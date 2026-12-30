terraform {
  required_providers {
    docker = {
      source  = "kreuzwerker/docker"
      version = "~> 3.0"
    }
  }
}

provider "docker" {}

variable "db_password" {
  type      = string
  sensitive = true
}

variable "secret_key" {
  type      = string
  sensitive = true
}

variable "gpu" {
  type    = bool
  default = true
}

locals {
  env = [
    "DATABASE_URL=postgresql://rag:${urlencode(var.db_password)}@postgres:5432/rag",
    "OLLAMA_URL=http://ollama:11434",
    "SECRET_KEY=${var.secret_key}",
  ]
  workers = {
    indexado  = "indexado,mantenimiento"
    preguntas = "preguntas"
  }
  app_files = concat(
    ["Dockerfile", "requirements.txt", "manage.py"],
    tolist(fileset("${path.module}/..", "rag/**/*.py")),
    tolist(fileset("${path.module}/..", "server/**/*.py")),
  )
  web_files = concat(
    ["Dockerfile", "nginx.conf", "index.html", "package.json", "package-lock.json", "vite.config.js"],
    tolist(fileset("${path.module}/../web", "src/**")),
  )
}

resource "docker_network" "rag" {
  name = "rag"
}

resource "docker_volume" "data" {
  for_each = toset(["postgres", "ollama", "media"])
  name     = "rag-${each.key}"
}

resource "docker_image" "app" {
  name = "rag-app"
  build {
    context = abspath("${path.module}/..")
  }
  triggers = { code = sha1(join("", [for f in local.app_files : filesha1("${path.module}/../${f}")])) }
}

resource "docker_image" "web" {
  name = "rag-web"
  build {
    context = abspath("${path.module}/../web")
  }
  triggers = { code = sha1(join("", [for f in local.web_files : filesha1("${path.module}/../web/${f}")])) }
}

resource "docker_container" "postgres" {
  name    = "rag-postgres"
  image   = "pgvector/pgvector:pg16"
  restart = "unless-stopped"
  env     = ["POSTGRES_USER=rag", "POSTGRES_DB=rag", "POSTGRES_PASSWORD=${var.db_password}"]
  networks_advanced {
    name    = docker_network.rag.name
    aliases = ["postgres"]
  }
  volumes {
    volume_name    = docker_volume.data["postgres"].name
    container_path = "/var/lib/postgresql/data"
  }
}

resource "docker_container" "ollama" {
  name    = "rag-ollama"
  image   = "ollama/ollama:latest"
  restart = "unless-stopped"
  gpus    = var.gpu ? "all" : null
  networks_advanced {
    name    = docker_network.rag.name
    aliases = ["ollama"]
  }
  volumes {
    volume_name    = docker_volume.data["ollama"].name
    container_path = "/root/.ollama"
  }
}

resource "docker_container" "django" {
  name    = "rag-django"
  image   = docker_image.app.image_id
  restart = "unless-stopped"
  env     = local.env
  networks_advanced {
    name    = docker_network.rag.name
    aliases = ["django"]
  }
  volumes {
    volume_name    = docker_volume.data["media"].name
    container_path = "/data"
  }
  depends_on = [docker_container.postgres]
}

resource "docker_container" "worker" {
  for_each = local.workers
  name     = "rag-worker-${each.key}"
  image    = docker_image.app.image_id
  restart  = "unless-stopped"
  env      = local.env
  command  = ["python", "manage.py", "procrastinate", "worker", "-q", each.value, "--concurrency", "1"]
  networks_advanced {
    name = docker_network.rag.name
  }
  volumes {
    volume_name    = docker_volume.data["media"].name
    container_path = "/data"
  }
  depends_on = [docker_container.django, docker_container.ollama]
}

resource "docker_container" "web" {
  name    = "rag-web"
  image   = docker_image.web.image_id
  restart = "unless-stopped"
  ports {
    internal = 80
    external = 8080
    ip       = "127.0.0.1"
  }
  networks_advanced {
    name = docker_network.rag.name
  }
  depends_on = [docker_container.django]
}

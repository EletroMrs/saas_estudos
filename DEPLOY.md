# Guia de Deploy - StudyPlan.AI (VPS Contabo)

Este guia explica como colocar seu projeto no ar em uma VPS Linux (Ubuntu/Debian) da Contabo, garantindo que ele não interfira em outras aplicações já existentes.

## 1. Preparação da VPS

Se o servidor for novo, ou se você ainda não tem as ferramentas base, rode:

```bash
# Atualizar repositórios
sudo apt update && sudo apt upgrade -y

# Instalar Node.js (Versão 20 LTS recomendada)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Instalar PM2 (Para manter o site rodando 24/7)
sudo npm install -g pm2

# Instalar Nginx (Para gerenciar domínios e SSL)
sudo apt install nginx -y
```

## 2. Configurando o Projeto no Servidor

### Passo A: Clonar o Código
Recomendo usar Git para levar o código ao servidor.

```bash
cd /var/www
# Substitua pela URL do seu repositório ou use o comando abaixo se for via SFTP
sudo mkdir studyplan-ai
sudo chown $USER:$USER studyplan-ai
cd studyplan-ai
# (Copie seus arquivos para cá via FileZilla ou Git clone)
```

### Passo B: Instalar Dependências e Build
```bash
npm install
npm run build
```

### Passo C: Configurar Variáveis de Ambiente
Crie o arquivo `.env` na raiz do projeto no servidor:
```bash
nano .env
```
Cole as variáveis (ajuste os valores):
```env
# URL do seu n8n rodando (pode ser localhost se estiver na mesma VPS)
N8N_WEBHOOK_URL=http://localhost:5678/webhook/sua-url-aqui
NODE_ENV=production
```

## 3. Rodando o Sistema com PM2

O PM2 garante que, se o site cair ou o servidor reiniciar, ele volte sozinho.

```bash
# Iniciar o projeto
pm2 start npm --name "studyplan-ai" -- start

# Salvar a lista para reiniciar com o sistema
pm2 save
pm2 startup
```

## 4. Configurando o Nginx (Recomendado)

Para que o site seja acessado via domínio (ex: `meusite.com`) e não via porta `3000`, use o Nginx como Proxy Reverso.

1. Crie o arquivo de configuração:
```bash
sudo nano /etc/nginx/sites-available/studyplan-ai
```

2. Cole o conteúdo abaixo (ajuste o seu domínio):
```nginx
server {
    listen 80;
    server_name seu-dominio.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

3. Ative o site:
```bash
sudo ln -s /etc/nginx/sites-available/studyplan-ai /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## 5. SSL (HTTPS Grátis)
Obrigatório para segurança hoje em dia. Use o Certbot:

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot --nginx -d seu-dominio.com
```

## 6. Comandos Úteis de Manutenção

| Comando | Descrição |
| :--- | :--- |
| `pm2 status` | Ver se o site está online |
| `pm2 logs studyplan-ai` | Ver erros em tempo real |
| `pm2 restart studyplan-ai` | Reiniciar após atualização de código |
| `tail -f /var/log/nginx/error.log` | Ver erros do Nginx |

## ⚠️ Observações para Servidor em Uso
Como você já tem outras coisas na VPS:
- **Porta**: O Next.js usa a porta `3000` por padrão. Se já estiver em uso, você pode mudar no comando do PM2: `pm2 start npm --name "studyplan-ai" -- start -- -p 3001`.
- **Nginx**: O Nginx gerencia múltiplos sites via `server_name`. Ele saberá qual site mostrar baseado no domínio que o usuário acessar, sem bagunçar suas outras infraestruturas.

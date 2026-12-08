# Ysairen Wendy | General Manager

The Dockerfile is intentionally omitted from this repository for the learning exercise. Create it before using the Docker build and deployment commands below. The application can still be run locally with npm.

An editorial executive portfolio with responsive navigation, animated section reveals, a professional timeline, expandable project outlines, and a server-backed contact form. Built with Next.js App Router, strict TypeScript, React, Tailwind CSS, Motion, and Lucide. Fonts are bundled locally, not fetched during the build.

## 1. Start locally

Install Node.js 24 LTS and npm. Open a terminal inside this project folder.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). If occupied, use `npm run dev -- --port 3001`.

To check and build the application:

```bash
npm run lint
npm run typecheck
npm test
npm run build
npm start
```

Stop the development server before running the production server on the same port.

`npm run build` also prepares the standalone server's public and static files. `npm start` runs that production server directly. Set `PORT` and `HOSTNAME` in the environment if you need to override its port or bind address.

## 2. Customize the profile

Edit **`data/profile.ts`** for biography, expertise, career history, project details, contact information, LinkedIn, and location. Add the real photograph under `public/images/`, then set `portrait` to `/images/your-file.jpg`.

Only the name and professional title were supplied as personal facts. Philosophy and positioning use the supplied draft copy. Career entries, credentials, and case studies are explicitly marked as placeholders. Review all positioning and biography with Ysairen Wendy before publishing. No employers, dates, qualifications, statistics, or outcomes have been invented. The `yw` monogram is a portrait placeholder, not an image of her. Architectural photographs are illustrative, not images of her workplace or projects.

Design tokens are in `styles/globals.css`; page composition is in `app/page.tsx`.

## 3. Configure real email delivery

The website runs without credentials, but the contact form returns a clear unavailable message until configured. It never reports a fake send. Contact requests are not stored in a database.

1. Create a Resend account and verify a sending domain.
2. Make a local `.env.local` file using `.env.example` as a template.
3. Set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (a verified sender), and `CONTACT_TO_EMAIL` (the real recipient).
4. Restart the app. Send a test and check both the Resend dashboard and the destination inbox. Provider acceptance does not guarantee inbox delivery.

Never use `NEXT_PUBLIC_` for secrets. Never commit populated environment files. The server applies field validation, a 24 KB body limit, an origin check, a honeypot, a minimum completion time, and a process-local limit of 10 requests/minute. This is basic protection for one learning container; limits reset on restart. Public production deployments need stronger shared rate limiting or a managed anti-abuse service.

## 4. Build the Docker image

Install and start Docker Desktop (Linux containers) on your computer, or Docker Engine on Linux. From the directory containing `Dockerfile`, run:

```bash
docker build -t ysairen-wendy-portfolio:v1 .
```

The final `.` means the current folder. The Dockerfile installs locked dependencies, builds Next.js standalone output, and copies only runtime artifacts into a lightweight Node.js 24 Alpine image. A non-root user starts `node server.js` on `0.0.0.0:3000`.

## 5. Run the container

The commands below use Bash multiline syntax. On PowerShell, put each complete command on one line instead of using `\` to continue it.

```bash
docker run -d \
  --name ysairen-wendy-portfolio \
  -p 3000:3000 \
  --restart unless-stopped \
  ysairen-wendy-portfolio:v1
```

`-d` runs it in the background. `-p 3000:3000` maps the computer's port to the container's port. The restart policy restarts a stopped process unless you intentionally stop the container. An unhealthy health check alone does not restart it.

Open [http://localhost:3000](http://localhost:3000).

For configured email, create a separate `.env.production` file (do not commit it), then add `--env-file .env.production` before the image name in the run command. Environment files are excluded from the image. Restrict the file's permissions on Linux with `chmod 600 .env.production`.

Check running containers and logs:

```bash
docker ps
docker logs ysairen-wendy-portfolio
docker inspect --format '{{.State.Health.Status}}' ysairen-wendy-portfolio
```

Stop the container, start it again, then remove it when finished:

```bash
docker stop ysairen-wendy-portfolio
docker start ysairen-wendy-portfolio
docker stop ysairen-wendy-portfolio
docker rm ysairen-wendy-portfolio
```

Removal requires the container to be stopped. It does not remove your image or source files.

## 6. Publish to Docker Hub

Create a Docker Hub account and a repository named `ysairen-wendy-portfolio`. Replace `YOUR_USERNAME` below with your real username. Do not put your password in the command or source code; follow the login prompt.

```bash
docker login
docker tag ysairen-wendy-portfolio:v1 YOUR_USERNAME/ysairen-wendy-portfolio:v1
docker push YOUR_USERNAME/ysairen-wendy-portfolio:v1
```

On another machine with Docker installed:

```bash
docker pull YOUR_USERNAME/ysairen-wendy-portfolio:v1
docker run -d \
  --name ysairen-wendy-portfolio \
  -p 3000:3000 \
  --restart unless-stopped \
  YOUR_USERNAME/ysairen-wendy-portfolio:v1
```

For a private repository, run `docker login` there first. Publish an image for the EC2 architecture: select an x86_64 EC2 instance when using an amd64 image. On an ARM computer targeting x86_64, build with `docker build --platform linux/amd64 -t ysairen-wendy-portfolio:v1 .`.

## 7. Deploy to Ubuntu EC2: training exercise

1. In AWS EC2, launch an Ubuntu Server 24.04 LTS x86_64 instance, select an appropriate instance size, create/select an SSH key pair, and assign a public IPv4 address. AWS charges may apply.
2. In the instance's attached Security Group, allow TCP **22** from **My IP** for SSH and Custom TCP **3000** from **My IP** for the website. Do not open port 3000 to everyone. If your public IP changes, update both rules.
3. Connect using EC2's displayed SSH command and your private key. Keep the private key private.
4. Install the Ubuntu-packaged Docker Engine:

```bash
sudo apt update
sudo apt install -y docker.io
sudo systemctl enable --now docker
sudo docker --version
```

5. Pull and run your published image. Use `sudo` consistently on this fresh Ubuntu installation:

```bash
sudo docker pull YOUR_USERNAME/ysairen-wendy-portfolio:v1
sudo docker run -d \
  --name ysairen-wendy-portfolio \
  -p 3000:3000 \
  --restart unless-stopped \
  YOUR_USERNAME/ysairen-wendy-portfolio:v1
sudo docker ps
sudo docker logs ysairen-wendy-portfolio
curl -f http://localhost:3000/api/health
```

If using a private image, run `sudo docker login` first. To enable email, create `.env.production` on the instance, restrict its permissions, and add `--env-file .env.production` before the image name. Do not upload local secrets to Git or Docker Hub.

6. In your browser, enter `http://EC2_PUBLIC_IP:3000`, replacing the placeholder with the instance's current public IPv4 address. Use **http**, not https, for this training setup. The browser must be on the IP allowed in the Security Group.
7. Do not send real private messages through an HTTP-only training site. Stop/terminate unused training resources to avoid charges.

### Updating the deployment

Build, tag, and push a new version such as `v2` on your development computer. On EC2, pull it before replacing the old container:

```bash
sudo docker pull YOUR_USERNAME/ysairen-wendy-portfolio:v2
sudo docker stop ysairen-wendy-portfolio
sudo docker rm ysairen-wendy-portfolio
sudo docker run -d \
  --name ysairen-wendy-portfolio \
  -p 3000:3000 \
  --restart unless-stopped \
  YOUR_USERNAME/ysairen-wendy-portfolio:v2
```

Add the same `--env-file` option again if previously used. This replacement causes brief downtime. Keep `v1` available to roll back by repeating the replacement with that tag.

## 8. Optional production domain and HTTPS

Training access on port 3000 is not the final public setup. Once you own a real domain, point its DNS A record to an EC2 Elastic IP, allow public 80/443 in the Security Group, and remove the public port-3000 rule. Keep SSH restricted to your IP.

Set `SITE_URL` to the actual `https://` origin in the environment file. For canonical URLs and sitemap generation, rebuild with the same nonsecret URL:

```bash
docker build --build-arg SITE_URL=https://YOUR_REAL_DOMAIN -t ysairen-wendy-portfolio:v2 .
```

Push the new image as described above. A domain is intentionally not invented here. Without `SITE_URL`, the sitemap is empty and canonical URLs are omitted.

For a Docker-only HTTPS setup, create a `Caddyfile` on EC2 (replace the domain):

```caddyfile
YOUR_REAL_DOMAIN {
  reverse_proxy ysairen-wendy-portfolio:3000
}
```

Stop and remove the training app container, then run the app internally and Caddy on public ports:

```bash
sudo docker network create portfolio-net
sudo docker run -d --name ysairen-wendy-portfolio --network portfolio-net \
  --env-file .env.production --restart unless-stopped \
  YOUR_USERNAME/ysairen-wendy-portfolio:v2
sudo docker run -d --name portfolio-proxy --network portfolio-net \
  -p 80:80 -p 443:443 \
  -v "$PWD/Caddyfile:/etc/caddy/Caddyfile:ro" \
  -v portfolio-caddy-data:/data -v portfolio-caddy-config:/config \
  --restart unless-stopped caddy:2-alpine
```

There is no host port mapping for the app here. With valid public DNS and reachable ports 80/443, Caddy obtains and renews HTTPS certificates automatically. Access the real `https://` domain, not the IP. Diagnose certificate setup with `sudo docker logs portfolio-proxy`.

## 9. Troubleshooting

- **Port already allocated:** stop the process using port 3000, or map `-p 3001:3000` and browse port 3001. Adjust EC2 rules if applicable.
- **Container name already in use:** inspect `docker ps -a`; start the existing container or intentionally stop/remove it before replacing it.
- **Website unreachable:** check `docker ps`, `docker logs`, the port mapping, EC2 public IP, and the attached Security Group source IP.
- **Email unavailable:** provide all three Resend settings and recreate the container; `docker start` does not change an existing container's environment.
- **Email error:** verify sender domain, API-key permissions, and recipient. Detailed provider responses are not exposed to visitors.
- **Origin rejected behind a proxy:** set `SITE_URL` to the browser's exact public origin and recreate the container.
- **Build failure:** verify Node 24, install via `npm ci`, and check available memory/disk. Do not change the package manager.
- **Unhealthy container:** inspect logs; the health check calls `/api/health`. It checks server liveness, not email delivery.

## 10. Verification and references

Docker commands must be executed on a Docker-enabled machine. Docker was not installed in the initial authoring environment; image build, container startup, health, lifecycle commands, Docker Hub publication, and EC2 deployment cannot be claimed as tested here. No email credentials were supplied, so real delivery needs your verification.

Local verification completed: production build, TypeScript, lint, five unit tests, and Chrome browser checks at mobile, tablet, desktop, and wide-desktop widths. Browser checks cover navigation, loaded images, internal links, expandable content, form validation, truthful unconfigured-email errors, API request defenses, metadata endpoints, and reduced motion. No real emails were sent.

Sources: [Next.js deployment](https://nextjs.org/docs/app/getting-started/deploying), [official Docker example](https://github.com/vercel/next.js/tree/canary/examples/with-docker), [Node.js release schedule](https://github.com/nodejs/Release), [Resend API](https://resend.com/docs/api-reference/emails/send-email), [Ubuntu Docker installation options](https://docs.docker.com/engine/install/ubuntu/), [Caddy automatic HTTPS](https://caddyserver.com/docs/automatic-https).

Illustrative photographs: Unsplash image IDs `photo-1497366811353-6870744d04b2`, `photo-1486406146926-c627a92ad1ab`, and `photo-1497366754035-f200968a6e72`. Replace these with approved personal/project photographs when available. Font packages include their own open-source licenses.

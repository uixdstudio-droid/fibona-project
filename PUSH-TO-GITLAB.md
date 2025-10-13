# Push to GitLab - Quick Guide

## ✅ All Changes Committed

Your code is ready to push to GitLab! All changes have been committed to the `main` branch.

---

## 🚀 Push to GitLab Now

Run this command in your terminal:

```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website"
git push gitlab main
```

You'll be prompted for your GitLab credentials:
- **Username**: Your GitLab username (sinaoshaghi or the account owner)
- **Password**: Your GitLab Personal Access Token (NOT your GitLab password)

---

## 🔑 If You Need a Personal Access Token

If you don't have a GitLab Personal Access Token:

### 1. Create Personal Access Token

1. Go to: https://gitlab.com/-/profile/personal_access_tokens
2. Click **Add new token**
3. Fill in:
   - **Token name**: `fibona-deployment`
   - **Expiration date**: Choose a date (1 year recommended)
   - **Scopes**: Check these boxes:
     - ✅ `api` (full API access)
     - ✅ `read_repository` (read repo)
     - ✅ `write_repository` (write repo)
4. Click **Create personal access token**
5. **COPY THE TOKEN** (you won't see it again!)

### 2. Use Token to Push

```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website"
git push gitlab main
```

When prompted:
- **Username**: Your GitLab username
- **Password**: Paste the Personal Access Token (not your GitLab password)

---

## 🔐 Alternative: Push with Token in URL (One-time)

If you prefer, use this one-liner (replace `YOUR_TOKEN` and `YOUR_USERNAME`):

```bash
cd "/Users/sinaoshaghi/Projects/Fibona Website"
git remote set-url gitlab https://YOUR_USERNAME:YOUR_TOKEN@gitlab.com/sinaoshaghi-group/fibona.git
git push gitlab main
```

Example:
```bash
git remote set-url gitlab https://sinaoshaghi:glpat-xxxxxxxxxxxxxxxxxxxx@gitlab.com/sinaoshaghi-group/fibona.git
git push gitlab main
```

---

## 📋 After Successful Push

### 1. Configure CI/CD Variables

Go to: https://gitlab.com/sinaoshaghi-group/fibona/-/settings/ci_cd

Click **Expand** next to **Variables**, then add:

| Key | Value | Protected | Masked |
|-----|-------|-----------|--------|
| `PRODUCTION_SERVER_HOST` | `5.223.41.183` | ✅ | ❌ |
| `PRODUCTION_SERVER_USER` | `root` | ✅ | ❌ |
| `PRODUCTION_SERVER_PASSWORD` | `kjb9zb7egijreghk2shg` | ✅ | ✅ |

### 2. Watch the Pipeline

1. Go to: https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines
2. You should see a pipeline running automatically
3. Wait for stages to complete:
   - 🔄 Install → Lint → Test → Build → Deploy

### 3. Deploy to Production

Once the pipeline is green:

1. In the pipeline view, find `deploy:production`
2. Click the **Play** button (▶️)
3. Monitor the deployment
4. Verify at: http://5.223.41.183/

---

## 📦 What's Included in This Push

### CI/CD Configuration
- ✅ `.gitlab-ci.yml` - Complete CI/CD pipeline
- ✅ `GITLAB-CI-SETUP.md` - Comprehensive setup guide

### Recent Fixes & Features
- ✅ i18n contact email fix (`info{'@'}fibona.com`)
- ✅ Auto scroll-to-top on navigation
- ✅ Cache management (30s dev, 5min prod)
- ✅ Missing translation keys (awards, services empty state)
- ✅ Admin panel responsive design
- ✅ Slug validation with helper component
- ✅ Settings API integration
- ✅ Font fixes (YekanBakh)

### Deployment Tools
- ✅ `deploy-automated.sh` - Automated deployment script
- ✅ `deploy-now.sh` - Interactive deployment script
- ✅ `MANUAL-DEPLOYMENT-GUIDE.md` - Manual deployment guide

---

## 🎯 Complete Workflow

```bash
# 1. Push to GitLab
cd "/Users/sinaoshaghi/Projects/Fibona Website"
git push gitlab main

# 2. Configure CI/CD variables (do this once)
# Visit: https://gitlab.com/sinaoshaghi-group/fibona/-/settings/ci_cd

# 3. Watch pipeline
# Visit: https://gitlab.com/sinaoshaghi-group/fibona/-/pipelines

# 4. When pipeline is green, manually trigger deploy:production

# 5. Verify deployment
# Frontend:    http://5.223.41.183/
# Admin Panel: http://5.223.41.183/panel/
# Backend API: http://5.223.41.183/health
```

---

## 🐛 Troubleshooting

### "fatal: could not read Username"
- Run: `git push gitlab main`
- Enter your GitLab username and Personal Access Token when prompted

### "Authentication failed"
- Make sure you're using a Personal Access Token (not your GitLab password)
- Ensure the token has `api`, `read_repository`, and `write_repository` scopes

### "Permission denied"
- Verify you have access to the `sinaoshaghi-group/fibona` project
- Ask the project owner to add you as a Maintainer or Owner

### "Repository not found"
- Verify the repository exists: https://gitlab.com/sinaoshaghi-group/fibona
- Check if the URL is correct

---

## 📚 Next Steps

After pushing to GitLab:

1. ✅ Read `GITLAB-CI-SETUP.md` for detailed CI/CD guide
2. ✅ Configure CI/CD variables in GitLab
3. ✅ Monitor your first pipeline run
4. ✅ Deploy to production when ready

---

## 🆘 Need Help?

- **GitLab CI/CD Docs**: https://docs.gitlab.com/ee/ci/
- **Personal Access Tokens**: https://docs.gitlab.com/ee/user/profile/personal_access_tokens.html
- **Pipeline Troubleshooting**: Check `GITLAB-CI-SETUP.md` → Troubleshooting section

---

**Ready to push!** Run the command above to get started. 🚀


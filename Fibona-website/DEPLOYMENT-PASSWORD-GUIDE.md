# 🔐 Password-Based Server Deployment Guide

**Your Server Details:**
- **IP:** `5.223.41.183`
- **Username:** `root`
- **Password:** `kjb9zb7egijreghk2shg`

---

## 🎯 **Simplified Deployment with Password Authentication**

No SSH keys needed! Just use your server password directly.

---

## 🔧 Step 1: Setup Your Server

### **Connect to Your Server**
```bash
ssh root@5.223.41.183
# Password: kjb9zb7egijreghk2shg
```

### **Run Setup Script**
```bash
# Copy the password-based setup script to your server
scp server-setup-password.sh root@5.223.41.183:/root/

# Connect and run setup
ssh root@5.223.41.183
chmod +x server-setup-password.sh
./server-setup-password.sh
```

**What the script does:**
- ✅ Installs Nginx, Python, rsync, sshpass
- ✅ Creates deployment directories
- ✅ Configures Nginx for frontend, admin, and backend
- ✅ Sets up proper permissions
- ✅ Creates placeholder files for testing

---

## 🔐 Step 2: Add GitHub Secrets (Password-Based)

Go to: **https://github.com/oshaghisina/New-Fibona/settings/secrets/actions**

### **Required Secrets (7 total):**

#### **Secret 1: SERVER_HOST**
```
Name: SERVER_HOST
Value: 5.223.41.183
```

#### **Secret 2: SSH_USER**
```
Name: SSH_USER
Value: root
```

#### **Secret 3: SERVER_PASSWORD**
```
Name: SERVER_PASSWORD
Value: kjb9zb7egijreghk2shg
```

#### **Secret 4: FRONTEND_DEPLOY_PATH**
```
Name: FRONTEND_DEPLOY_PATH
Value: /var/www/html/fibona
```

#### **Secret 5: ADMIN_DEPLOY_PATH**
```
Name: ADMIN_DEPLOY_PATH
Value: /var/www/html/fibona-admin
```

#### **Secret 6: BACKEND_DEPLOY_PATH**
```
Name: BACKEND_DEPLOY_PATH
Value: /var/www/fibona-backend
```

#### **Secret 7: POST_DEPLOY_COMMANDS**
```
Name: POST_DEPLOY_COMMANDS
Value: cd /var/www/fibona-backend && python3.11 -m venv venv && source venv/bin/activate && pip install -r requirements.txt && alembic upgrade head && systemctl restart fibona-backend || echo 'Backend not ready yet'
```

#### **Secret 8: HEALTH_CHECK_URL**
```
Name: HEALTH_CHECK_URL
Value: http://5.223.41.183
```

---

## 🚀 Step 3: Deploy!

```bash
# From your local machine
cd "/Users/sinaoshaghi/Projects/Fibona Website/Fibona-website"
git add .
git commit -m "deploy: setup password-based server deployment"
git push origin master
```

**GitHub Actions will automatically:**
1. Build frontend and admin
2. Deploy to your server using password authentication
3. Run post-deploy commands
4. Verify health check

---

## 🔍 Step 4: Monitor Deployment

### **Check GitHub Actions**
- Go to: https://github.com/oshaghisina/New-Fibona/actions
- Look for "Deploy to Server" workflow
- Watch it build and deploy

### **Check Your Site**
- **Frontend:** http://5.223.41.183
- **Admin:** http://5.223.41.183/admin (when configured)

---

## 🔐 Security Considerations

### **Change Default Password (Recommended)**
```bash
# SSH into your server
ssh root@5.223.41.183

# Change password
passwd
# Enter new password twice

# Update GitHub secret with new password
```

### **Setup Firewall (Optional)**
```bash
# Install and configure UFW
apt install ufw -y
ufw allow ssh
ufw allow 80
ufw allow 443
ufw --force enable
```

### **Install Fail2ban (Optional)**
```bash
# Install fail2ban for additional security
apt install fail2ban -y
systemctl enable fail2ban
systemctl start fail2ban
```

---

## 📊 What's Different from SSH Key Method

| Feature | SSH Key Method | Password Method |
|---------|----------------|-----------------|
| **Setup Complexity** | More complex | ✅ Simple |
| **Security** | ✅ More secure | Less secure |
| **Secrets Required** | 8 secrets | ✅ 8 secrets |
| **SSH Key Generation** | Required | ❌ Not needed |
| **Password Management** | Not needed | ✅ Direct password |
| **GitHub Secrets** | SSH_PRIVATE_KEY | SERVER_PASSWORD |

---

## 🎯 Quick Reference

### **Your Server URLs:**
- **Frontend:** http://5.223.41.183
- **Admin:** http://5.223.41.183/admin
- **API:** http://5.223.41.183/api (when backend is running)

### **GitHub Secrets (8 total):**
1. `SERVER_HOST` → `5.223.41.183`
2. `SSH_USER` → `root`
3. `SERVER_PASSWORD` → `kjb9zb7egijreghk2shg`
4. `FRONTEND_DEPLOY_PATH` → `/var/www/html/fibona`
5. `ADMIN_DEPLOY_PATH` → `/var/www/html/fibona-admin`
6. `BACKEND_DEPLOY_PATH` → `/var/www/fibona-backend`
7. `POST_DEPLOY_COMMANDS` → [Backend setup commands]
8. `HEALTH_CHECK_URL` → `http://5.223.41.183`

### **Deployment Commands:**
```bash
# Setup server
scp server-setup-password.sh root@5.223.41.183:/root/
ssh root@5.223.41.183
./server-setup-password.sh

# Deploy
git push origin master
```

---

## ✅ Checklist

- [ ] Connected to server via SSH
- [ ] Ran password-based setup script
- [ ] Added 8 GitHub secrets
- [ ] Pushed to master to trigger deployment
- [ ] Verified deployment in GitHub Actions
- [ ] Checked site at http://5.223.41.183
- [ ] Changed default password (recommended)
- [ ] Applied security hardening (optional)

---

## 🚨 Troubleshooting

### **Deployment Fails: Authentication**
- ✅ Verify `SERVER_PASSWORD` secret is correct
- ✅ Check `SSH_USER` is `root`
- ✅ Ensure `SERVER_HOST` is `5.223.41.183`

### **Deployment Fails: Connection**
- ✅ Check server is running: `ping 5.223.41.183`
- ✅ Verify SSH port 22 is open
- ✅ Check server firewall settings

### **Site Not Loading**
- ✅ Check Nginx status: `systemctl status nginx`
- ✅ Check file permissions: `ls -la /var/www/html/fibona`
- ✅ Check Nginx logs: `tail -f /var/log/nginx/error.log`

---

## 🎉 **Benefits of Password Authentication**

✅ **Simpler Setup** - No SSH key generation needed  
✅ **Faster Deployment** - Direct password authentication  
✅ **Easier Management** - Just update password secret if changed  
✅ **No Key Rotation** - No need to manage SSH keys  

---

**Your password-based deployment is ready!** 🚀

**Next:** Run the setup script, add the 8 secrets, and push to master!

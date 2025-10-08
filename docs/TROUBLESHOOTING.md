# Troubleshooting Guide

Common issues and solutions for Fibona development and deployment.

## 🔧 Development Issues

### Services Won't Start

**Symptom**: `./scripts/start-dev.sh` fails or services don't start

**Solutions**:
1. Check if ports are already in use:
   ```bash
   lsof -i :8000  # Backend
   lsof -i :5173  # Frontend
   lsof -i :3001  # Admin
   ```

2. Kill existing processes:
   ```bash
   ./scripts/stop-dev.sh
   # Or manually: kill -9 <PID>
   ```

3. Check dependencies:
   ```bash
   cd Fibona-website && pnpm install
   cd ../admin && pnpm install
   cd ../Fibona-website/backend && pip install -r requirements.txt
   ```

### Health Check Fails

**Symptom**: `./scripts/health-check.sh` shows unhealthy services

**Solutions**:
1. Wait 10-15 seconds after starting services
2. Check logs:
   ```bash
   tail -f logs/backend.log
   tail -f logs/frontend.log
   tail -f logs/admin.log
   ```
3. Check for error messages
4. Restart specific service

### Database Issues

**Symptom**: Backend fails with database errors

**Solutions**:
1. Check database file exists:
   ```bash
   ls -la Fibona-website/backend/fibona_cms.db
   ```

2. Run migrations:
   ```bash
   cd Fibona-website/backend
   source venv/bin/activate
   alembic upgrade head
   ```

3. Reset database (development only):
   ```bash
   rm fibona_cms.db
   alembic upgrade head
   python seed_data.py
   ```

## 🚀 Deployment Issues

### GitHub Actions Fails

**Symptom**: Workflow fails in GitHub Actions

**Solutions**:
1. Check workflow logs in Actions tab
2. Verify secrets are configured
3. Check syntax in workflow files
4. Review recent commits

### Push Authentication Fails

**Symptom**: Cannot push to GitHub

**Solutions**:
1. Check credentials:
   ```bash
   git config --global credential.helper
   ```

2. Use Personal Access Token (not password)
3. Clear credential cache:
   ```bash
   git credential-cache exit
   ```

4. Re-authenticate with PAT

### Deployment Doesn't Update Website

**Symptom**: Changes pushed but website not updated

**Solutions**:
1. Check GitHub Actions completed successfully
2. Verify deployment workflow ran
3. Check server files:
   ```bash
   ssh root@5.223.41.183 "ls -la /var/www/html/fibona"
   ```
4. Clear browser cache
5. Check nginx configuration

## 🌐 Production Issues

### Website Returns 404

**Solutions**:
1. Check nginx status:
   ```bash
   ssh root@5.223.41.183 "systemctl status nginx"
   ```

2. Verify files exist:
   ```bash
   ssh root@5.223.41.183 "ls /var/www/html/fibona/index.html"
   ```

3. Check nginx config:
   ```bash
   ssh root@5.223.41.183 "nginx -t"
   ```

4. Review nginx error logs:
   ```bash
   ssh root@5.223.41.183 "tail -50 /var/log/nginx/error.log"
   ```

### Admin Panel Not Loading

**Solutions**:
1. Check nginx configuration for /panel location
2. Verify admin files deployed:
   ```bash
   ssh root@5.223.41.183 "ls /var/www/html/fibona-admin"
   ```
3. Check file permissions
4. Review browser console for errors

### Slow Performance

**Solutions**:
1. Check server resources:
   ```bash
   ssh root@5.223.41.183 "free -h && df -h"
   ```

2. Review nginx logs for errors
3. Check database size
4. Consider CDN for assets
5. Enable compression in nginx

## 🐛 Common Errors

### "Module not found"
- Run `pnpm install` in affected directory
- Check import paths
- Verify file exists

### "Port already in use"
- Stop existing process
- Change port in configuration
- Check for zombie processes

### "Permission denied"
- Check file permissions
- Use sudo if needed (server only)
- Verify user has access

### "CORS error"
- Check backend CORS configuration
- Verify API URL in frontend
- Check browser console for details

## 📞 Getting Help

1. Check this guide
2. Review GitHub Issues
3. Check deployment logs
4. Contact team lead

## 🔍 Debugging Tips

### Enable Verbose Logging

Frontend/Admin:
- Open browser DevTools (F12)
- Check Console tab
- Check Network tab

Backend:
- Check `logs/backend.log`
- Enable debug mode in `app/main.py`
- Review SQLAlchemy queries

### Common Debug Commands

```bash
# Check git status
git status -sb

# View recent commits
git log --oneline -5

# Check running processes
ps aux | grep node
ps aux | grep uvicorn

# Check ports in use
netstat -tuln | grep LISTEN

# Test API directly
curl http://localhost:8000/docs
```

## 📚 Additional Resources

- [README](../README.md)
- [Deployment Guide](DEPLOYMENT.md)
- [Contributing Guide](../CONTRIBUTING.md)

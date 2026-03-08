module.exports = {
  apps: [{
    name: 'autorazorpay',
    script: 'app.py',
    interpreter: 'python3',
    cwd: '/root/autorazorpay',
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '1G',
    env: {
      FLASK_APP: 'app.py',
      FLASK_ENV: 'production',
      TELEGRAM_BOT_TOKEN: 'YOUR_BOT_TOKEN',
      TELEGRAM_CHAT_ID: 'CHAT_ID'
    },
    error_file: '/root/autorazorpay/logs/error.log',
    out_file: '/root/autorazorpay/logs/out.log',
    log_file: '/root/autorazorpay/logs/combined.log',
    time: true
  }]
};

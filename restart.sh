#!/bin/bash
# LEP Platform Auto-Restart Script
# Run this to restart the server if it crashes
# Usage: bash restart.sh

PORT=3000
APP_DIR="/home/team/shared/lep-platform"
LOG_FILE="/tmp/lep-server.log"

# Kill existing process on port
kill_process() {
  local pid=$(sudo ss -Htlnp | grep ":${PORT}" | grep -oP 'pid=\K\d+' 2>/dev/null)
  if [ -n "$pid" ]; then
    echo "Killing existing process $pid on port $PORT"
    sudo kill "$pid" 2>/dev/null
    sleep 1
  fi
}

# Start the server
start_server() {
  echo "Starting LEP platform on port $PORT..."
  cd "$APP_DIR" || exit 1
  nohup npx next start -p "$PORT" > "$LOG_FILE" 2>&1 &
  sleep 3
  if curl -s -o /dev/null -w "%{http_code}" http://localhost:$PORT | grep -q 200; then
    echo "✓ LEP Platform is running on port $PORT"
    echo "✓ URL: https://bec3d1196dd538aabfcc9407c05dbe27.ctonew.app"
    return 0
  else
    echo "✗ Failed to start server. Check logs: $LOG_FILE"
    cat "$LOG_FILE"
    return 1
  fi
}

# Main
kill_process
start_server

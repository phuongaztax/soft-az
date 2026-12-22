#!/bin/sh
# Đăng trang chính và trang Kiến thức lên VPS. Chạy ở thư mục gốc dự án: sh deploy/dang.sh
# Cần file deploy/may-chu.local (không đưa lên GitHub):
#   MAY_CHU=root@dia-chi-may-chu
#   KHOA=~/.ssh/ten-khoa
set -eu
cd "$(dirname "$0")/.."
. ./deploy/may-chu.local
node scripts/kiem-tra.js
# Chỉ những file khách cần xem. mau/ và demo/ đăng riêng trên Vercel.
tar -czf - index.html kien-thuc.html favicon.svg robots.txt sitemap.xml css js assets |
  ssh -i "$KHOA" -o BatchMode=yes "$MAY_CHU" '
    set -eu; cd /opt/softaz; umask 022
    rm -rf www/site.moi; mkdir -p www/site.moi
    tar -xzf - -C www/site.moi --no-same-owner
    test -s www/site.moi/index.html
    chmod -R a+rX www/site.moi
    rm -rf www/site.cu; if [ -d www/site ]; then mv www/site www/site.cu; fi
    mv www/site.moi www/site
    echo "Đã đổi sang bản mới. Bản trước nằm ở /opt/softaz/www/site.cu"'

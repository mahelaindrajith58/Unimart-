@echo off
REM Guide 04: Local database backup script
echo Creating backup of unimart database...
"C:\Program Files\MySQL\MySQL Server 9.7\bin\mysqldump.exe" -u unimart_app -p --single-transaction --routines --triggers unimart > unimart_backup.sql
echo Backup saved to unimart_backup.sql

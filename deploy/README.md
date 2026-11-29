# deploy/ — 部署与数据快照

存放数据库快照，用于本地备份、环境迁移和线上初始化。

## travel_planner.sql

完整数据库导出，包含：

- 7 张表的建表语句
- 24 条公开行程（含 days、activities 明细，约 360 个活动）
- 用户账号（密码为 bcrypt 哈希，不可逆）
- 评论、点赞、收藏等关联数据

> 该文件被 `.gitignore` 中的 `deploy/*.sql` 排除，**不会提交到仓库**，只在本地保存。本 README 会被正常提交。

## 导入到本地

```bash
mysql -u root -p --default-character-set=utf8mb4 travel_planner < deploy/travel_planner.sql
```

## 导入到线上（Railway 等）

1. 在数据库服务中临时开启公网 TCP 代理，拿到 `主机:端口`
2. 用本地客户端导入：

```bash
cd deploy
mysql -h <主机> -P <端口> -u <用户> -p --default-character-set=utf8mb4 <库名> -e "source travel_planner.sql"
```

3. 导入完成后**立即关闭公网代理**，避免数据库暴露在公网

## 重新生成快照

本地数据有变动后（例如新增城市行程）：

```bash
mysqldump -u root -p --default-character-set=utf8mb4 --single-transaction --no-create-db travel_planner > deploy/travel_planner.sql
```

`--single-transaction` 保证导出期间不锁表、数据一致。

## 注意

- 导入使用 `--default-character-set=utf8mb4`，否则中文会变成 `?`
- 不要用 PowerShell 的 `Invoke-RestMethod` 发送含中文的 JSON 请求体，会被编码成问号；数据库写入请用 mysql 客户端或 Node 脚本
- 快照里的账号密码是哈希值，但仍然建议只在自己机器和私有环境中流转

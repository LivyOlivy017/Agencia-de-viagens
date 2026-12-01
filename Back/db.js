import postgres from "postgres";

const sql = postgres("postgres://root:root@192.168.1.75:5432/postgres");

export default sql;

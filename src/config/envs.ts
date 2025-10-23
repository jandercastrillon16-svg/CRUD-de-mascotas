import 'dotenv/config';
import { get } from 'env-var';

export const envs = {

    MYSQL_HOST: get('MYSQL_HOST').default('localhost').asString(),
    MYSQL_USER: get('MYSQL_USER').default('root').asString(),
    MYSQL_PASSWORD: get('MYSQL_PASSWORD').default('admin').asString(),
    MYSQL_DATABASE: get('MYSQL_DATABASE').default('mascotasdb').asString(),
    MYSQL_PORT: get('MYSQL_PORT').default('3306').asPortNumber(),
}
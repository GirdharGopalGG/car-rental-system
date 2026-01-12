import { prisma } from './client.js';
async function main() {
    const user = await prisma.users.create({
        data: {
            username: 'gg',
            password: '123123',
        }
    });
    console.log(user);
}
main();

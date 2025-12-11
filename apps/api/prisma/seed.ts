import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  const hashedAdminPassword = await bcrypt.hash('admin123', 10);
  const hashedUserPassword = await bcrypt.hash('user123', 10);

  const admin = await prisma.user.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      password: hashedAdminPassword,
      permissions: ['CREATE_USER', 'READ_USER', 'UPDATE_USER', 'DELETE_USER'],
    },
  });

  console.log('✅ Created admin user:', admin.username);

  const user = await prisma.user.upsert({
    where: { username: 'user' },
    update: {},
    create: {
      username: 'user',
      password: hashedUserPassword,
      permissions: ['READ_USER'],
    },
  });

  console.log('✅ Created regular user:', user.username);

  const guest = await prisma.user.upsert({
    where: { username: 'guest' },
    update: {},
    create: {
      username: 'guest',
      password: await bcrypt.hash('guest123', 10),
      permissions: [],
    },
  });

  console.log('✅ Created guest user:', guest.username);

  console.log('\n📊 Seed Summary:');
  console.log('- Admin (username: admin, password: admin123)');
  console.log('  Permissions: CREATE_USER, READ_USER, UPDATE_USER, DELETE_USER');
  console.log('- User (username: user, password: user123)');
  console.log('  Permissions: READ_USER');
  console.log('- Guest (username: guest, password: guest123)');
  console.log('  Permissions: None');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
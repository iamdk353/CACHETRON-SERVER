import { faker } from '@faker-js/faker';

export default function generateCacheData(count) {
  const cacheData= [];
  const keyArr=[];

  for (let i = 0; i < count; i++) {
    const dataType = faker.helpers.arrayElement([
      'user',
      'session',
      'config',
      'post',
      'token',
      'weather',
      'cart',
      'settings',
      'stats',
      'message',
    ]);

    let value;

    switch (dataType) {
      case 'user':
        value = {
          id: faker.string.uuid(),
          name: faker.person.fullName(),
          email: faker.internet.email(),
          age: faker.number.int({ min: 18, max: 60 }),
          isActive: faker.datatype.boolean(),
        };
        break;

      case 'session':
        value = {
          sessionId: faker.string.alphanumeric(10),
          status: faker.helpers.arrayElement(['active', 'inactive', 'expired']),
          lastLogin: faker.date.recent(),
        };
        break;

      case 'config':
        value = {
          theme: faker.helpers.arrayElement(['dark', 'light', 'system']),
          language: faker.helpers.arrayElement(['en', 'es', 'fr', 'de']),
        };
        break;

      case 'post':
        value = {
          id: faker.string.uuid(),
          title: faker.lorem.sentence(4),
          tags: faker.lorem.words(3).split(' '),
          published: faker.datatype.boolean(),
          createdAt: faker.date.past(),
        };
        break;

      case 'token':
        value = faker.string.alphanumeric(24);
        break;

      case 'weather':
        value = {
          city: faker.location.city(),
          temp: faker.number.float({ min: -10, max: 40, precision: 0.1 }),
          humidity: faker.number.int({ min: 20, max: 100 }),
          condition: faker.helpers.arrayElement(['sunny', 'cloudy', 'rainy', 'snowy']),
        };
        break;

      case 'cart':
        value = {
          items: Array.from({ length: faker.number.int({ min: 1, max: 5 }) }, () => ({
            productId: faker.string.alphanumeric(8),
            quantity: faker.number.int({ min: 1, max: 3 }),
            price: faker.commerce.price(),
          })),
          total: faker.commerce.price(),
        };
        break;

      case 'settings':
        value = {
          notifications: faker.datatype.boolean(),
          backupEnabled: faker.datatype.boolean(),
          lastBackup: faker.date.recent(),
        };
        break;

      case 'stats':
        value = {
          views: faker.number.int({ min: 100, max: 10000 }),
          likes: faker.number.int({ min: 0, max: 5000 }),
          shares: faker.number.int({ min: 0, max: 1000 }),
        };
        break;

      case 'message':
        value = {
          from: faker.internet.email(),
          to: faker.internet.email(),
          subject: faker.lorem.sentence(),
          body: faker.lorem.paragraph(),
          isRead: faker.datatype.boolean(),
        };
        break;

      default:
        // random fallback type
        value = faker.helpers.arrayElement([
          faker.lorem.word(),
          faker.number.int(),
          faker.datatype.boolean(),
          [faker.lorem.word(), faker.lorem.word()],
          { random: faker.lorem.sentence() },
        ]);
    }

    const ttl = faker.number.int({ min: 60, max:3600  }); 
    const CacheKey=`${dataType}_${faker.string.alphanumeric(6)}`

    keyArr.push(CacheKey)
    cacheData.push({
      key:CacheKey,
      value,
      ttl,
    });
  }

  return {cacheData,keyArr};
}


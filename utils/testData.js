export const users = {

  validUser: {
    name: 'Test',
    email: 'test@test.com',
    password: 'test123'
  },

  adminUser: {
    email: 'admin@test.com',
    password: '123456'
  },

};

// Factory — call at test execution time, not at module load, so each test gets a unique email
export const createDynamicUser = () => {
  const ts = Date.now();
  return {
    name: `Sakib${ts}`,
    email: `sakib${ts}@test.com`,
    password: 'sakib123',
    newPassword: 'sakib1234',
  };
};

export const addressData = {

  validAddress: {
    fullName: 'Sakib',
    street: 'Basabo',
    city: 'Dhaka',
    postal: '1214',
    phone: '01552339425'
  }

};

export const products = {

  keyboard: 'Random Keyboard',
  laptop: 'Laptop',
  charger: 'Charger'

};

import * as migration_20261211_014326_initial from './20261211_014326_initial';
import * as migration_20261211_035136_storefront_products from './20261211_035136_storefront_products';

export const migrations = [
  {
    up: migration_20261211_014326_initial.up,
    down: migration_20261211_014326_initial.down,
    name: '20261211_014326_initial',
  },
  {
    up: migration_20261211_035136_storefront_products.up,
    down: migration_20261211_035136_storefront_products.down,
    name: '20261211_035136_storefront_products'
  },
];

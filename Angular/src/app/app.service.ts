import { Injectable } from '@angular/core';
import DataSource from 'devextreme/data/data_source';
import { sales } from './app.data';

@Injectable()
export class Service {
  getDataSource(): DataSource {
    return new DataSource({
      store: {
        type: 'array',
        key: 'Id',
        data: sales,
      },
    });
  }
}

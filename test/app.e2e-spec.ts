import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Items API (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/items (GET) should return an array', async () => {
    const res = await request(app.getHttpServer())
      .get('/items')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('/items/:id (GET) should return one item', async () => {
    const res = await request(app.getHttpServer())
      .get('/items/1')
      .expect(200);

    expect(res.body).toHaveProperty('id', 1);
    expect(res.body).toHaveProperty('name');
  });

  it('/items?q=VILLE (GET) should filter results', async () => {
    const res = await request(app.getHttpServer())
      .get('/items?q=VILLE')
      .expect(200);

    expect(Array.isArray(res.body)).toBe(true);
    if (res.body.length > 0) {
      expect(res.body[0].name.toLowerCase()).toContain('ville');
    }
  });

  it('/items (POST) should create a new item', async () => {
    const newItem = {
      name: 'Test IRVE',
      description: 'Test description',
      imageUrl: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/Electric_car_charging_icon.svg',
      latitude: 48.85,
      longitude: 2.35,
    };

    const res = await request(app.getHttpServer())
      .post('/items')
      .send(newItem)
      .expect(201);

    expect(res.body).toHaveProperty('id');
    expect(res.body.name).toBe('Test IRVE');
  });

  it('/items/:id (PUT) should update favorite', async () => {
    const res = await request(app.getHttpServer())
      .put('/items/1')
      .send({ isFavorite: true })
      .expect(200);

    expect(res.body.isFavorite).toBe(true);
  });

  it('/items (GET) items should have valid coordinates', async () => {
    const res = await request(app.getHttpServer())
      .get('/items')
      .expect(200);

    const first = res.body[0];
    expect(first.latitude).not.toBe(0);
    expect(first.longitude).not.toBe(0);
  });
});

import { expect } from '@playwright/test';
import { pwApi, test } from 'pw-api-plugin';

test.describe('PW-API-PLUGIN PLAYWRIGHT API Tests for https://jsonplaceholder.typicode.com', () => {

  const baseURL = 'https://jsonplaceholder.typicode.com';

  test('Verify pwAPI GET, HEAD, POST, PUT, PATCH, DELETE in a single test', async ({ request, page }) => {

    // example of Get
    const getResponse = await pwApi.get({ request, page }, `${baseURL}/posts/1`);
    expect(getResponse.status()).toBe(200);
    const responseBodyGet = await getResponse.json();
    expect(responseBodyGet).toHaveProperty('id', 1);

    // example of Head
    const headResponse = await pwApi.head({ request, page }, `${baseURL}/posts/1`);
    expect(headResponse.status()).toBe(200);


    // example of post (with request body and request headers)
    const postResponse = await pwApi.post({ request, page }, `${baseURL}/posts`, {
      data: {
        title: 'foo',
        body: 'bar',
        userId: 1
      },
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
    });
    expect(postResponse.status()).toBe(201);
    const responseBodyPost = await postResponse.json();
    expect(responseBodyPost).toHaveProperty('id');

    // example of put (with request: body, headers, params, timeout, maxRetries)
    const responsePut = await pwApi.put({ request, page }, 'https://jsonplaceholder.typicode.com/posts/1', {
      data: {
        id: 1,
        title: 'foo',
        body: 'bar',
        userId: 1
      },
      headers: {
        'Content-type': 'application/json; charset=UTF-8',
      },
      params: { _limit: 1000, _details: true },
      timeout: 2000,
      maxRetries: 1,
    }
    )

    expect(responsePut.ok()).toBeTruthy();
    const responseBodyPut = await responsePut.json();
    expect(responseBodyPut).toHaveProperty('id', 1);

    // example of patch ( with request body and request headers)
    const responsePatch = await pwApi.patch({ request, page }, `https://jsonplaceholder.typicode.com/posts/1`,
      {
        data: {
          title: 'hello',
        },
        headers: {
          'Content-type': 'application/json; charset=UTF-8',
        }
      }
    );
    expect(responsePatch.ok()).toBeTruthy();

    // example of delete
    const responseDelete = await pwApi.delete({ request, page }, `https://jsonplaceholder.typicode.com/posts/1`);
    expect(responseDelete.ok()).toBeTruthy();
  });

  test('Verify pwAPI FETCH (using default GET method)', async ({ request, page }) => {

    // example fetch (GET by default)
    const responseFetch = await pwApi.fetch({ request, page }, `${baseURL}/posts`);
    expect(responseFetch.status()).toBe(200);
    const responseBodyFetch = await responseFetch.json();
    expect(responseBodyFetch.length).toBeGreaterThan(4);
  });

  test('Verify pwAPI for Failing GET method (404)', async ({ request, page }) => {

    // example of Get with wrong URL
    const responseFetch = await pwApi.get({ request, page }, `${baseURL}/this-is-a-non-sense-endpoint`);
    expect(responseFetch.status()).toBe(404);
  });
});


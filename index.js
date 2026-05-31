'use strict';
const { createClient } = require('conversa-sdk');
require('dotenv').config();

const client = createClient(process.env.CONVERSA_API_KEY, {
  endpoint: process.env.CONVERSA_ENDPOINT
});

client.summarise('wildlife-elephants').then(summary => {
  console.log('SDK reachable:', summary.status);
}).catch(err => {
  console.error('Error:', err.message);
});

const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const vendorPaymentsRouter = require('./routes/vendor_payments');

const app = express();
const port = 3000;

app.use(bodyParser.json());

const uri = "mongodb://root:M8i8426NMF6CF0tZEbvGgV0H@172.21.122.88:27017";
mongoose.connect(uri, {'dbName': 'transactionsDB'});

app.use('/vendorPayments', vendorPaymentsRouter);

app.listen(port, () => {
    console.log(`Server running on port http://localhost:${port}`);
});
const { parentPort, workerData } = require('worker_threads');
const path = require('path');
const fs = require('fs');
const ExcelJS = require('exceljs');
const csv = require('csv-parser');
const mongoose  = require('mongoose');

const Agent = require('../models/Agent');
const User = require('../models/User');
const Account = require('../models/Account');
const PolicyCategory = require('../models/PolicyCategory');
const PolicyCarrier = require('../models/PolicyCarrier');
const Policy = require('../models/Policy');

async function main() {
    const uri = process.env.MONGO_URI;
    await mongoose.connect(uri);

    const filePath = workerData.filePath;
    const ext = path.extname(filePath).toLowerCase();
    let rows = [];

    // Read Excel or CSV
    if (ext === '.xlsx') {
        const workbook = new ExcelJS.Workbook();
        await workbook.xlsx.readFile(filePath);
        const sheet = workbook.worksheets[0];
        const headers = sheet.getRow(1).values;

        sheet.eachRow((row, rowNumber) => {
            if (rowNumber === 1) return;
            let rowData = {};
            row.values.forEach((cell, idx) => {
                if (headers[idx]) {
                    rowData[headers[idx]] = cell || null;
                }
            });
            rows.push(rowData);
        });

    } else if (ext === '.csv') {
        rows = await new Promise((resolve, reject) => {
            const results = [];
            fs.createReadStream(filePath)
                .pipe(csv())
                .on('data', data => results.push(data))
                .on('end', () => resolve(results))
                .on('error', err => reject(err));
        });
    } else {
        throw new Error('Unsupported file format. Only .csv and .xlsx are supported.');
    }

    for (const row of rows) {
        try {
            // 1️⃣ Agent
            let agentDoc = null;
            const agentName = row['agent'] || row['Agent'] || row['Agent Name'];
            if (agentName) {
                agentDoc = await Agent.findOneAndUpdate(
                    { name: agentName.trim() },
                    { name: agentName.trim() },
                    { upsert: true, new: true }
                );
            }

            // 2️⃣ User
            let userDoc = null;
            const firstName = row['firstname'] || row['first name'] || row['FirstName'] || row['firstName'];
            if (firstName) {
                const dob = row['dob'] || row['DOB'] ? new Date(row['dob'] || row['DOB']) : null;
                userDoc = await User.findOneAndUpdate(
                    { email: (row['email'] || row['Email'] || '').trim() },
                    {
                        firstName: firstName.trim(),
                        dob,
                        address: row['address'] || row['Address'] || '',
                        phoneNumber: row['phone'] || row['Phone'] || '',
                        state: row['state'] || '',
                        zipCode: row['zip'] || row['zip code'] || '',
                        email: row['email'] || '',
                        gender: row['gender'] || '',
                        userType: row['userType'] || row['user type'] || '',
                        city: row['city'] || ''
                    },
                    { upsert: true, new: true }
                );
            }

            // 3️⃣ Account
            let accountDoc = null;
            const accountName = row['account_name'] || row['accountName'] || row['Account Name'] || row['Account'];
            if (accountName) {
                accountDoc = await Account.findOneAndUpdate(
                    { name: accountName.trim(), userId: userDoc?._id || null },
                    {
                        name: accountName.trim(),
                        userId: userDoc?._id || null,
                        csr: row['csr'] || '',
                        hasActiveClientPolicy: row['hasActive ClientPolicy'] === 'true' || false
                    },
                    { upsert: true, new: true }
                );
            }

            // 4️⃣ Policy Category
            let categoryDoc = null;
            const categoryName = row['category_name'] || row['Policy Category'];
            if (categoryName) {
                categoryDoc = await PolicyCategory.findOneAndUpdate(
                    { categoryName: categoryName.trim() },
                    { categoryName: categoryName.trim() },
                    { upsert: true, new: true }
                );
            }

            // 5️⃣ Policy Carrier
            let companyDoc = null;
            const companyName = row['company_name'] || row['Carrier'];
            if (companyName) {
                companyDoc = await PolicyCarrier.findOneAndUpdate(
                    { companyName: companyName.trim() },
                    { companyName: companyName.trim() },
                    { upsert: true, new: true }
                );
            }

            // 6️⃣ Policy
            const policyNumber = row['policy_number'] || row['policy number'] || row['policyNumber'] || row['PolicyNumber'];
            if (policyNumber) {
                await Policy.findOneAndUpdate(
                    { policyNumber: policyNumber.trim() },
                    {
                        policyNumber: policyNumber.trim(),
                        startDate: row['policy_start_date'] ? new Date(row['policy_start_date']) : null,
                        endDate: row['policy_end_date'] ? new Date(row['policy_end_date']) : null,
                        policyMode: row['policy_mode'] ? Number(row['policy_mode']) : null,
                        producer: row['producer'] || '',
                        premiumAmountWritten: row['premium_amount_written'] ? Number(row['premium_amount_written']) : null,
                        premiumAmount: row['premium_amount'] ? Number(row['premium_amount']) : null,
                        policyType: row['policy_type'] || '',
                        policyCategoryId: categoryDoc?._id || null,
                        companyId: companyDoc?._id || null,
                        userId: userDoc?._id || null,
                        agentId: agentDoc?._id || null,
                        accountId: accountDoc?._id || null
                    },
                    { upsert: true, new: true }
                );
            }

        } catch (e) {
            console.error('Row insert error', e);
        }
    }

    parentPort.postMessage({ status: 'done', rows: rows.length });
}

main().catch(err => {
    parentPort.postMessage({ error: err.message });
});

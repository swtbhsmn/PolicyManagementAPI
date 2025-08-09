const express = require('express');
const Policy = require('../models/Policy');
const User = require('../models/User');

const PolicyCategory = require('../models/PolicyCategory');
const PolicyCarrier = require('../models/PolicyCarrier');
const Agent = require('../models/Agent');
const Account = require('../models/Account');


const router = express.Router();

router.get('/user/:username', async (req, res) => {
    const username = req.params.username;
    const user = await User.findOne({ firstName: username },{ _id: 1 } );
    if (!user) return res.status(404).json({ error: 'User not found' });
    const policies = await Policy.find({ userId: user._id }).
        populate("userId")
            .populate('policyCategoryId', 'categoryName')
            .populate('companyId', 'companyName')
            .populate({
                path: 'accountId',
                select: 'accountName csr hasActiveClientPolicy'
            })
            .populate('agentId')
    res.json({policies });
});

router.get('/aggregate', async (req, res) => {
    try {
        const agg = await Policy.aggregate([
            {
                $lookup: {
                    from: 'users',
                    localField: 'userId',
                    foreignField: '_id',
                    as: 'user'
                }
            },
            { $unwind: { path: '$user', preserveNullAndEmptyArrays: true } },
            {
                $group: {
                    _id: '$user._id',
                    username: { $first: '$user.firstName' },
                    totalPolicies: { $sum: 1 },
                    totalPremium: { $sum: { $ifNull: ['$premiumAmount', 0] } },
                    policies: {
                        $push: {
                            policyNumber: '$policyNumber',
                            startDate: '$startDate',
                            endDate: '$endDate',
                            premiumAmount: '$premiumAmount'
                        }
                    }
                }
            },
            {
                $project: {
                    _id: 0,
                    userId: '$_id',
                    username: 1,
                    totalPolicies: 1,
                    totalPremium: 1,
                    policies: 1
                }
            }
        ]);
        res.json(agg);
    } catch (err) {
        console.error('Error aggregating policies:', err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;

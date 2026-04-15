const Policy = require('../models/Policy');
const Claim = require('../models/Claim');

exports.getPolicies = async (req, res) => {
    try {
        const policies = await Policy.find();
        res.json(policies);
    } catch (err) {
        res.status(500).json({ msg: "Server Has An Error" });
    }
};

exports.fileClaim = async (req, res) => {
    try {
        const { policyId, claimAmount, description, incidentDate } = req.body;
        const newClaim = new Claim({
            user: req.user.id, 
            policy: policyId,
            claimAmount,
            description,
            incidentDate
        });
        await newClaim.save();
        res.status(201).json(newClaim);
    } catch (err) {
        res.status(500).json({ msg: "Server Has An Error" });
    }
};

exports.updateClaimStatus = async (req, res) => {
    try {
        const { status } = req.body;
        const claim = await Claim.findByIdAndUpdate(req.params.id, { status }, { new: true });
        res.json(claim);
    } catch (err) {
        res.status(500).json({ msg: "Server Has An Error" });
    }
};
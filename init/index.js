const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

require("dotenv").config({
    path: require("path").join(__dirname, "../.env")
});

const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN
});

const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

const initDB = async () => {

    const listingsWithGeometry = [];

    for (const obj of initData.data) {

        const result = await geocodingClient.forwardGeocode({
            query: `${obj.location}, ${obj.country}`,
            limit: 1
        }).send();

        const feature = result.body.features[0];

        if (!feature) {
            throw new Error(
                `Location not found: ${obj.location}, ${obj.country}`
            );
        }

        listingsWithGeometry.push({
            ...obj,
            owner: "6afef33c9f58ce600f32429d",
            geometry: feature.geometry
        });
    }

    await Listing.deleteMany({});

    await Listing.insertMany(listingsWithGeometry);

    console.log("Data was initialized with geometry!");
};

async function main() {
    try {
        await mongoose.connect(MONGO_URL);

        console.log("Connected to DB");

        await initDB();

    } catch (err) {
        console.log(err);

    } finally {
        await mongoose.connection.close();
    }
}

main();













// const mongoose = require("mongoose");
// const initData = require("./data.js");
// const Listing = require("../models/listing.js");

// require("dotenv").config({
//     path: require("path").join(__dirname, "../.env")
// });

// const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");
// const geocodingClient = mbxGeocoding({
//     accessToken: process.env.MAP_TOKEN
// });

// const MONGO_URL = "mongodb://127.0.0.1:27017/wonderlust";

// main()
//     .then(()=> {
//         console.log("connected to DB");
//     })
//     .catch((err) => {
//         console.log(err);
//     })

// async function main() {
//     await mongoose.connect(MONGO_URL);
// }

// const initDB = async () => {

//     const listingsWithGeometry = [];

//     for (const obj of initData.data) {

//         const result = await geocodingClient.forwardGeocode({
//             query: `${obj.location}, ${obj.country}`,
//             limit: 1
//         }).send();

//         const feature = result.body.features[0];

//         if (!feature) {
//             throw new Error(
//                 `Location not found: ${obj.location}, ${obj.country}`
//             );
//         }

//         listingsWithGeometry.push({
//             ...obj,
//             owner: "6afef33c9f58ce600f32429d",
//             geometry: feature.geometry
//         });
//     }

//     await Listing.deleteMany({});

//     await Listing.insertMany(listingsWithGeometry);

//     console.log("Data was initialized with geometry!");
// };

// const initDB = async () => {
//     await Listing.deleteMany({});
//     initData.data = initData.data.map((obj) => (
//         {...obj, owner : "6afef33c9f58ce600f32429d",}
//     ));
//     await Listing.insertMany(initData.data);
//     console.log("data was initialized");
// };

// initDB();

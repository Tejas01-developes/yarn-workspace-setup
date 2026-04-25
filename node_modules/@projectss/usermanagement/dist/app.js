import express from 'express';
import { databaseconnect } from './dbconnect/connect.js';
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.listen(3000, async () => {
    await databaseconnect();
    console.log("port started on the port 3000");
});
//# sourceMappingURL=app.js.map
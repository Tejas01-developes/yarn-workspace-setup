import express from 'express';
import { databaseconnect } from '@projectss/usermanagement';
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.listen(3001, async () => {
    await databaseconnect();
    console.log("server started on the port 3001");
});
//# sourceMappingURL=app.js.map
import app from "./app";
import { AppDataSource } from "./config/data-source";
import { EntryService } from "./service/Entry.service";
import { ProductService } from "./service/product.service";
import { StoreService } from "./service/store.service";

const PORT = 4000;

AppDataSource.initialize()
.then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
    
})
.catch((error) => {
    console.log(error)
})

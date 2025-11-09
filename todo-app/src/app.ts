import { MongoDatabase } from "./config/database/mongo/init"
import { EnvAdapter } from "./config/plugins"
import { AppRouter } from "./presentation/routes/app.routes"
import { Server } from "./presentation/server"

(async() => {
    await main()
})()

async function main() {

    await MongoDatabase.connect({
        dbName: EnvAdapter.MONGO_DB,
        mongoUri: EnvAdapter.MONGO_URL
    })

    const server = new Server({ 
        port: EnvAdapter.PORT,
        router: AppRouter.routes,
        publicPath: 'public'
    })

    await server.start()
}

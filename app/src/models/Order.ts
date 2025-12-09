import { Model, belongsTo } from "firebase-lucid"
import User from "./User"

export default class Order extends Model {
    buyer_id!: string
    product_ids!: string[]
    static collectionName = "orders"

    @belongsTo(() => User, { type: "foreignKey", foreignKey: "buyer_id" })
    declare buyer: User
}
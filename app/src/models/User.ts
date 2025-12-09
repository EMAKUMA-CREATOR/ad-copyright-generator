import { Model, hasMany } from "firebase-lucid"
import Order from "./Order"

export default class User extends Model {
    name!: string

    @hasMany(() => Order, { type: "foreignKey", foreignKey: "buyer_id" })
    declare orders: Order[]
}
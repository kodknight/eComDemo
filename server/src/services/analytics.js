import Order from "../models/order.js";
import Product from "../models/product.js";
import User from "../models/User.js";

const getAnalytics=async ()=>{
    const usersCount=await User.countDocuments()
    const productsCount=await Product.countDocuments()
    const {ordersCount, totalRevenue} = (await Order.aggregate([{
        $group:{
            _id:null,
            ordersCount:{$sum:1},
            totalRevenue:{$sum:"$totalAmount"}
        },
        
    }]))[0]
    
    return {users_count:usersCount,products_count:productsCount,orders_count:ordersCount||0,total_revenue:totalRevenue||0}
}

const getSalesAnalyticsBetween=async (startDate,endDate)=>{
   
    
    const salesAgg = (await Order.aggregate([
        {$match:{createdAt:{
            $gte:startDate,
            $lte:endDate}
        }},
        {$group:{
            _id:{$dateToString:{format:"%Y-%m-%d",date:"$createdAt"}},
            revenue:{$sum:"$totalAmount"},
            sale:{$sum:1}
        }},{
            $sort:{_id:1}
        }
        
    ]))
    const dailySales =getDatesBetween(startDate,endDate).map(date=>{
        const saleInfo=salesAgg.find(item=>item._id===date)
        return {
            date,
            sale:saleInfo?.sale||0,
            revenue:saleInfo?.revenue||0
        }
    })
    return dailySales
}

const getDatesBetween=(startDate,endDate)=>{
    const dates=[]
    let currentDate=new Date(startDate)
    if (endDate<startDate) throw Error("End data < Start Date") 
    while  (currentDate<=endDate){
        
        dates.push(currentDate.toISOString().split("T")[0])
        currentDate.setDate(currentDate.getDate()+1)
    }

    return dates
}

const analyticsService={
    getAnalytics,
    getSalesAnalyticsBetween
}

export default analyticsService;
import analyticsService from "../services/analytics.js"
import { resMsg } from "../utils/formatter.js";

export const getAnalytics=async(req,res)=>{
    const {period=7}=req.query
    const aggAnalytics = await analyticsService.getAnalytics();
    const today=new Date()
    const startDate=new Date()
    startDate.setDate(today.getDate()-period)

    const dailyAnalytics = await analyticsService.getSalesAnalyticsBetween(startDate,today);

    res.json(resMsg({success:true,data:{agg_analytics:aggAnalytics,daily_analytics:dailyAnalytics}}))
} 
/*
{
  success: true,
  data: {...},        // Main payload
  message: '...',     // Optional descriptive text
  statusCode: 200     // Optional: mirror HTTP status
}
{
  success: false,
  error: 'Something went wrong',
  statusCode: 500,
  details: {}         // Optional: extra context for debugging
} */
export const resMsg=({success=false,data=null,message=null,error=null,details=null,statusCode=null,isSystemError=true})=>{
    return Object.fromEntries(
            Object.entries({success,data,message,error:error?!isSystemError?error:"Unexpected error occured":null,details,statusCode}).filter(([_, v]) => v != null))
}
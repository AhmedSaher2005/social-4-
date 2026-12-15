import type { Request, Response, NextFunction } from "express";
import type { ZodType } from "zod";
import { AppError } from "../utils/globalErrorHandling.js";
import { GraphQLError } from "graphql";

type ReqType = keyof Request;
type SchemaType = Partial<Record<ReqType, ZodType>>;

export const Validation = (schema: SchemaType) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    const ResultError = [];
    for (const key of Object.keys(schema) as ReqType[]) {
      if(req.file){
        req.body.attachments = req.file;
      }
            if(req.files){
        req.body.attachments = req.files;
      }

      if (!schema[key]) continue;
    
      const result = schema[key].safeParse(req[key]);
      if (!result.success) {
        ResultError.push(result.error.message);
      }
    }

    if (ResultError.length > 0) {
      throw new AppError(JSON.parse(ResultError.join(", ")));
    }

    next();
  };
};
export const validation_gql=(schema:ZodType,data:any)=>{
const result=schema.safeParse(data)
if (result.error?.message) {
  throw new GraphQLError(result.error.message)
}
return true

}
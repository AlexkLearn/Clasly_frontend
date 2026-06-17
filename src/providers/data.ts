import { createDataProvider, CreateDataProviderOptions } from "@refinedev/rest";
import { HttpError } from "@refinedev/core";
import { CreateResponse, GetOneResponse, ListResponse } from "@/types";
import { BACKEND_BASE_URL } from "@/constants";


if (!BACKEND_BASE_URL)
  throw new Error('BACKEND_BASE_URL is not configured. Please set it in your .env file!')

const buildHttpError = async (response: Response): Promise<HttpError> => {
  let message = "Request failed."

  try {
    const payload = ( await response.json() ) as { message?: string }

    if (payload?.message) message = payload.message;
  }
  catch (e) {
    console.error(e);
  }

  return {
    message,
    statusCode: response.status
  }
}


const options: CreateDataProviderOptions ={
  getList: {
    getEndpoint: ({ resource }) => resource,

    buildQueryParams: async ({ resource, pagination, filters }) => {
      const page = pagination?.currentPage ?? 1;
      const pageSize = pagination?.pageSize ?? 10;

      const params: Record<string, string|number> = { page, limit: pageSize }

      filters?.forEach(
        (filter) => {
          const field = 'field' in filter ? filter.field : '';
          const value = String(filter.value);

          if (resource === 'subjects') {
            if (field === 'department') params.department = value;
            if (field === 'name' || field === 'code') params.search = value;
          }
          
          if (resource === 'users' && field === 'role') {
            params.role = value;
          }
          
          if (resource === 'classes') {
            if (field === 'name') params.search = value;
            if (field === 'subject') params.subject = value;
            if (field === 'teacher') params.teacher = value;
          }
        }
      )

      return params;
    },

    mapResponse: async (response) => {
      if (!response.ok) throw await buildHttpError(response);
      const payload: ListResponse = await response.clone().json()
      return payload.data ?? [];
    },
    
    getTotalCount: async (response) => {
      if (!response.ok) throw await buildHttpError(response);
      const payload: ListResponse = await response.clone().json()
      return payload.pagination?.total ?? payload.data?.length ?? 0;
    }

  },

  create: {
    getEndpoint: ({ resource }) => resource,

    buildBodyParams: async ({ variables }) => variables,

    mapResponse: async (response) => {
      if (!response.ok)
        throw await buildHttpError(response);

      const json: CreateResponse = await response.json();

      return json.data ?? [];
    }
  },

  getOne: {
    getEndpoint: ({ resource, id }) => `${resource}/${id}`,
    
    mapResponse: async (response) => {
      if (!response.ok)
        throw await buildHttpError(response);

      const json: GetOneResponse = await response.json();

      if (!json.data) {
        throw {
          message: "Resource not found.",
          statusCode: 404,
        } as HttpError;
      }
      
      return json.data;
    },
  }

}


const { dataProvider } = createDataProvider(BACKEND_BASE_URL, options)

export {
  dataProvider
}
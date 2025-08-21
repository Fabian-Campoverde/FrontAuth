import axios from "axios";
import { loadAbort } from "../../utilities";
import { UseApiCall } from "../../models/useApi.model";


const BASE_URL = 'http://127.0.0.1:8000/api'; 


export const createUser = (user: any): UseApiCall<null> => {
  const controller = loadAbort();

  return {
    call: axios.post<null>(`${BASE_URL}/auth/register`, user, { signal: controller.signal }),
    controller
  }
}

export const loginUser = (user: any): UseApiCall<null> => {
  const controller = loadAbort();

  return {
    call: axios.post<null>(`${BASE_URL}/auth/login`, user, { signal: controller.signal }),
    controller
  }
}
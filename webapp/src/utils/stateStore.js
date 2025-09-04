import { RequestStatus } from "./requestEnum";

export const whilePending = (stateName) => {
  return (state, action) => {
    state[stateName].status = RequestStatus.LOADING;
    if (state[stateName].error) state[stateName].error = null;
  };
};
export const whileFulfilling = (stateName, cb) => {
  return (state, action) => {
    const { success, data, message, error } = action.payload.data;

    if (success) {
      state[stateName].status = RequestStatus.SUCCEED;
      if (state[stateName].data?.length) {
        if (data?.length)
          state[stateName].data = [...state[stateName].data, ...data];
        else state[stateName].fetchingDisabled = true;
      } else state[stateName].data = data;

      if (message) state[stateName].message = message;
    } else {
      state[stateName].status = RequestStatus.FAILED;
      state[stateName].error = error;
    }
    if (cb) cb(state, state[stateName], data);
  };
};

export const deconstructResponse = async (axiosFunc, payload) => {
  try {
    const { status, data } = await axiosFunc(...payload);

    return { status, data };
  } catch (error) {
    const { status, data } = error.response;

    return { status, data };
  }
};

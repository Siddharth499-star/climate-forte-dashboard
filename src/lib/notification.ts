import toast from 'react-hot-toast';

export const handleSuccess = (msg: string) => {
    return toast.success(msg);
};

export const handleError = (msg: string) => {
    return toast.error(msg);
};

import { useSelector } from 'react-redux';

export const useConnection = () => {
    const connection = useSelector((state) => state.connection);
    return connection;
};

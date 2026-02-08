import { useSelector, useDispatch } from 'react-redux';
import { sendMessage } from './chatThunks';
import { createSelector } from '@reduxjs/toolkit';

// Memoized selector could be moved to slice file or here
const selectMessages = createSelector(
    [(state) => state.messages.items, (state, roomId) => roomId],
    (items, roomId) => {
        return Object.values(items)
            .filter((m) => m.roomId === roomId)
            .sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
    }
);

export const useChat = (roomId) => {
    const dispatch = useDispatch();
    const messages = useSelector((state) => selectMessages(state, roomId));

    const send = (content) => {
        if (!content.trim()) return;
        dispatch(sendMessage({ content, roomId }));
    };

    return { messages, send };
};

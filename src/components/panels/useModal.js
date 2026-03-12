// src/components/panels/useModal.js
import { useState } from 'react';
import Modal from './Modal';

export const useModal = () => {
    const [modalState, setModalState] = useState({
        isOpen: false,
        config: {}
    });

    const showModal = (config) => {
        return new Promise((resolve) => {
            setModalState({
                isOpen: true,
                config: {
                    ...config,
                    onClose: (result) => {
                        setModalState({ isOpen: false, config: {} });
                        resolve(result);
                        if (config.onClose) config.onClose(result);
                    }
                }
            });
        });
    };

    const ModalRenderer = () => (
        <Modal {...modalState.config} isOpen={modalState.isOpen} />
    );

    return { showModal, ModalRenderer };
};
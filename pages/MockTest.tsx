
import React, { useState, useEffect } from 'react';
import type { Test, Question } from '../types';
import Card from '../components/Card';
import Modal from '../components/Modal';

const mockTests: Test[] = [
    {
        id: 'react-basics',
        title: 'React Basics',
        description: 'Test your foundational knowledge of React.',
        questions: [
            { id: 1, text: 'What is JSX?', options: ['A JavaScript syntax extension', 'A CSS preprocessor', 'A database query language', 'A React component'], correctAnswer: 'A JavaScript syntax extension' },
            { id: 2, text: 'How do you pass data to a component from its parent?', options: ['State', 'Props', 'Services', 'Context'], correctAnswer: 'Props' },
            { id: 3, text: 'What hook is used to manage state in a functional component?', options: ['useEffect', 'useContext', 'useState', 'useReducer'], correctAnswer: 'useState' },
        ],
    },
    {
        id: 'ts-fundamentals',
        title: 'TypeScript Fundamentals',
        description: 'Check your understanding of TypeScript essentials.',
        questions: [
            { id: 1, text: 'Which of the following is a basic type in TypeScript?', options: ['String', 'Number', 'Boolean', 'All of the above'], correctAnswer: 'All of the above' },
            { id: 2, text: 'How do you define an interface in TypeScript?', options: ['interface MyInterface {}', 'class MyInterface {}', 'type MyInterface = {};', 'function MyInterface() {}'], correctAnswer: 'interface MyInterface {}' },
        ],
    },
    {
        id: 'history-rashtrakutas',
        title: 'History: Rashtrakuta Dynasty (Kannada)',
        description: 'A test on the history of the Rashtrakuta dynasty. Questions are in Kannada.',
        questions: [
            { id: 1, text: 'ರಾಷ್ಟ್ರಕೂಟ ವಂಶವನ್ನು ಸ್ಥಾಪಿಸಿದ ರಾಜ ಯಾರು?', options: ['ದಂತಿದುರ್ಯ', 'ದಂತಿದುರ್ಗ', 'ಅಮೋಘವರ್ಷ', 'ಕೃಷ್ಣ I'], correctAnswer: 'ದಂತಿದುರ್ಗ' },
            { id: 2, text: 'ರಾಷ್ಟ್ರಕೂಟರ ರಾಜಧಾನಿ ಯಾವುದು?', options: ['ಅಣೇಹಳ್ಳಿ', 'ಮಣ್ಯಖೇತ', 'ಹಂಪಿ', 'ಬಾದಾಮಿ'], correctAnswer: 'ಮಣ್ಯಖೇತ' },
            { id: 3, text: 'ರಾಷ್ಟ್ರಕೂಟ ವಂಶದ ಪ್ರಸಿದ್ಧ ಗುಹಾಮಂದಿರ ಯಾವುದು?', options: ['ಎಲೋರಾ ಕೈಲಾಸನಾಥ', 'ಅಜಂತಾ ಗುಹೆಗಳು', 'ಹಂಪಿ ವಿರೂಪಾಕ್ಷ', 'ಬಾದಾಮಿ ಗುಹೆ'], correctAnswer: 'ಎಲೋರಾ ಕೈಲಾಸನಾಥ' },
            { id: 4, text: 'ಅಮೋಘವರ್ಷ I ಯಾವ ಪುಸ್ತಕ ಬರೆದನು?', options: ['ಕಾವ್ಯಮೀಮಾಂಸೆ', 'ಕವಿರಾಜಮಾರ್ಗ', 'ಗೀತಾ ಸಾರ', 'ಶಿಲ್ಪಶಾಸ್ತ್ರ'], correctAnswer: 'ಕವಿರಾಜಮಾರ್ಗ' },
            { id: 5, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಪ್ರಸಿದ್ಧ ಪ್ರತಿಮಾ?', options: ['ಗೋಮಟೇಶ್ವರ', 'ನಂದಿ', 'ವೀರುಪಾಕ್ಷ', 'ಅರವತ್ತಾರು ಯೋಗಿನಿ'], correctAnswer: 'ಗೋಮಟೇಶ್ವರ' },
            { id: 6, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದಲ್ಲಿ ಕನ್ನಡದ ಮೊದಲ ಕಾವ್ಯ ಯಾವುದು?', options: ['ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ', 'ಕವಿರಾಜಮಾರ್ಗ', 'ಪಂಪ ಭಾರತ', 'ಅದಿಪುರಾಣ'], correctAnswer: 'ಕವಿರಾಜಮಾರ್ಗ' },
            { id: 7, text: 'ಕೃಷ್ಣ I ಯವರ ಮಹತ್ವದ ಕೃತಿಕೈ?', options: ['ಕೈಲಾಸನಾಥ ದೇವಾಲಯ', 'ಮಹಾದೇವಿ ದೇವಾಲಯ', 'ಹೊಯ್ಸಳೇಶ್ವರ', 'ಬೃಹದೀಶ್ವರ'], correctAnswer: 'ಕೈಲಾಸನಾಥ ದೇವಾಲಯ' },
            { id: 8, text: 'ಅಮೋಘವರ್ಷನ ಧರ್ಮ ಏನು?', options: ['ಶೈವ', 'ಜೈನ', 'ಬೌದ್ಧ', 'ವೈಷ್ಣವ'], correctAnswer: 'ಜೈನ' },
            { id: 9, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಶಕ್ತಿಶಾಲಿ ರಾಜ ಯಾರು?', options: ['ಅಮೋಘವರ್ಷ', 'ದಂತಿದುರ್ಗ', 'ಕೃಷ್ಣ III', 'ಪುಲಕೇಶಿ II'], correctAnswer: 'ಕೃಷ್ಣ III' },
            { id: 10, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಪತನಕ್ಕೆ ಕಾರಣವಾದವರು?', options: ['ಚೋಳರು', 'ಹೋಯ್ಸಳರು', 'ಪಾಂಡ್ಯರು', 'ಚಾಳುಕ್ಯರು'], correctAnswer: 'ಚಾಳುಕ್ಯರು' },
            { id: 11, text: 'ಕೃಷ್ಣ III ಯಾವ ಬಿರುದಿನಿಂದ ಪ್ರಸಿದ್ಧ?', options: ['ಅಖಂಡ ಭಾರತೇಶ್ವರ', 'ಸಮುದ್ರಗುಪ್ತ', 'ರಾಯಗೃಹೇಶ್ವರ', 'ಕೀರ್ತಿವರ್ಮ'], correctAnswer: 'ಅಖಂಡ ಭಾರತೇಶ್ವರ' },
            { id: 12, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಪ್ರಸಿದ್ಧ ದೇಗುಲ ಸ್ಥಳ?', options: ['ಪಟ್ಟದಕಲ್', 'ಎಲೋರಾ', 'ಅಜಂತಾ', 'ಬಾದಾಮಿ'], correctAnswer: 'ಎಲೋರಾ' },
            { id: 13, text: 'ಅಮೋಘವರ್ಷ I ಯವರ ಕಾಲದಲ್ಲಿ ಶ್ರೇಷ್ಠ ಜೈನ ಪಂಡಿತ ಯಾರು?', options: ['ಪೂಜ್ಯಪಾದ', 'ಜಿನಸೇನ', 'ಕೂವಲಯಾನಂದ', 'ಬಸವಣ್ಣ'], correctAnswer: 'ಜಿನಸೇನ' },
            { id: 14, text: 'ಗೋಮಟೇಶ್ವರ ಪ್ರತಿಮೆ ಯಾರ ಕಾಲದಲ್ಲಿ ನಿರ್ಮಿಸಲಾಯಿತು?', options: ['ಕೃಷ್ಣ III', 'ಅಮೋಘವರ್ಷ', 'ದಂತಿದುರ್ಗ', 'ಚಾಮುಂಡರಾಯ'], correctAnswer: 'ಚಾಮುಂಡರಾಯ' },
            { id: 15, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಪ್ರಮುಖ ಪುರಾಣ?', options: ['ಅದಿಪುರಾಣ', 'ಭಾರತ', 'ರಾಮಾಯಣ', 'ಹರಿವಂಶ'], correctAnswer: 'ಅದಿಪುರಾಣ' },
            { id: 16, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದಲ್ಲಿ ಪ್ರಸಿದ್ಧ ಸಂಗೀತ ಪಂಡಿತ?', options: ['ಸರ್ವಣ', 'ತ್ರಿಪುಟ', 'ಸರಸ್ವತಿ', 'ಸರಂಗದೇವ'], correctAnswer: 'ಸರಂಗದೇವ' },
            { id: 17, text: 'ಅಮೋಘವರ್ಷನ ಬಿರುದು?', options: ['ಅತ್ರೋಕ್ತ', 'ನೃಪತುಂಗ', 'ಮಹಾಮಲ್ಲ', 'ಧರ್ಮವರ್ಷ'], correctAnswer: 'ನೃಪತುಂಗ' },
            { id: 18, text: 'ರಾಷ್ಟ್ರಕೂಟರು ಯಾವ ನದೀ ತೀರದಲ್ಲಿ ಆಳಿದರು?', options: ['ಗೋದಾವರಿ', 'ಕೃಷ್ಣಾ', 'ಭೀಮಾ', 'ಮಲಪ್ರಭಾ'], correctAnswer: 'ಭೀಮಾ' },
            { id: 19, text: 'ಕೃಷ್ಣ III ಯಾವ ಚೋಳ ರಾಜನ ಮೇಲೆ ಜಯ ಸಾಧಿಸಿದನು?', options: ['ರಾಜರಾಜ I', 'ಅದಿತ್ಯ', 'ಗಂದರಾಧಿತ್ಯ', 'ಪರಾಂತಕ I'], correctAnswer: 'ಪರಾಂತಕ I' },
            { id: 20, text: 'ಅಮೋಘವರ್ಷ I ಯಾವ ಶೈಲಿಯ ಕಾವ್ಯಕ್ಕೆ ಪ್ರಸಿದ್ಧ?', options: ['ಪ್ರಾಕೃತ', 'ಕನ್ನಡ', 'ಸಂಸ್ಕೃತ', 'ತಮಿಳು'], correctAnswer: 'ಕನ್ನಡ' },
            { id: 21, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕೊನೆಯ ಶಕ್ತಿಶಾಲಿ ರಾಜ?', options: ['ಅಮೋಘವರ್ಷ II', 'ಕೃಷ್ಣ III', 'ದಂತಿದುರ್ಗ', 'ಇಂದ್ರ III'], correctAnswer: 'ಕೃಷ್ಣ III' },
            { id: 22, text: 'ಎಲೋರಾದ ಕೈಲಾಸನಾಥ ದೇವಾಲಯ ಯಾವ ರಾಜನ ಕಾಲದಲ್ಲಿ ನಿರ್ಮಿಸಲಾಯಿತು?', options: ['ಕೃಷ್ಣ I', 'ಅಮೋಘವರ್ಷ', 'ದಂತಿದುರ್ಗ', 'ಇಂದ್ರ II'], correctAnswer: 'ಕೃಷ್ಣ I' },
            { id: 23, text: 'ರಾಷ್ಟ್ರಕೂಟರು ಯಾವ ಧರ್ಮವನ್ನು ಹೆಚ್ಚಿನ ಪ್ರೋತ್ಸಾಹ ನೀಡಿದರು?', options: ['ಜೈನ', 'ಬೌದ್ಧ', 'ಶೈವ', 'ವೈಷ್ಣವ'], correctAnswer: 'ಜೈನ' },
            { id: 24, text: 'ಅಮೋಘವರ್ಷನು ಯಾವ ನಗರವನ್ನು ರಾಜಧಾನಿ ಮಾಡಿದನು?', options: ['ಮಣ್ಯಖೇತ', 'ಎಲೋರಾ', 'ಗಂಗಾವತಿ', 'ಹಂಪಿ'], correctAnswer: 'ಮಣ್ಯಖೇತ' },
            { id: 25, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದ ಶ್ರೇಷ್ಠ ಶಾಸನ?', options: ['ಸಾಂಗಿ ಶಾಸನ', 'ಎಲೋರಾ ಶಾಸನ', 'ನಸಿಕ್ ಶಾಸನ', 'ಐಹೊಳೆ ಶಾಸನ'], correctAnswer: 'ಸಾಂಗಿ ಶಾಸನ' },
            { id: 26, text: 'ಕೃಷ್ಣ III ಯಾವ ಕಾವ್ಯಕ್ಕೆ ಪ್ರಸಿದ್ಧ?', options: ['ಅದಿಪುರಾಣ', 'ಪಂಪ ಭಾರತ', 'ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ', 'ರಸನಾಥಕ'], correctAnswer: 'ವಿಕ್ರಮಾರ್ಜುನ ವಿಜಯ' },
            { id: 27, text: 'ಜಿನಸೇನನು ಬರೆದ ಪ್ರಸಿದ್ಧ ಕೃತಿ?', options: ['ಅದಿಪುರಾಣ', 'ಭಾರತ', 'ಕವಿರಾಜಮಾರ್ಗ', 'ಚರಿತಮಂಜರಿ'], correctAnswer: 'ಅದಿಪುರಾಣ' },
            { id: 28, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದಲ್ಲಿ ಕನ್ನಡ ಕಾವ್ಯದ ಆದಿಕವಿ?', options: ['ಪಂಪ', 'ರನ್ನ', 'ಪೊನ್ನ', 'ಅಮೋಘವರ್ಷ'], correctAnswer: 'ಪಂಪ' },
            { id: 29, text: 'ರಾಷ್ಟ್ರಕೂಟರು ಯಾವ ವಾಸ್ತುಶೈಲಿಗೆ ಪ್ರಸಿದ್ಧರು?', options: ['ದ್ರಾವಿಡ', 'ನಾಗರ', 'ವೇಶರ', 'ಹೋಯ್ಸಳ'], correctAnswer: 'ವೇಶರ' },
            { id: 30, text: 'ಕೃಷ್ಣ I ಯಾವ ಶಿಲ್ಪವನ್ನು ನಿರ್ಮಿಸಿದನು?', options: ['ಕೈಲಾಸನಾಥ', 'ಬೃಹದೀಶ್ವರ', 'ಹೊಯ್ಸಳೇಶ್ವರ', 'ಮಹಾದೇವಿ'], correctAnswer: 'ಕೈಲಾಸನಾಥ' },
            { id: 31, text: 'ಅಮೋಘವರ್ಷ I ಯಾವ ಕ್ಷೇತ್ರಕ್ಕೆ ಹೆಚ್ಚಿನ ಪ್ರೋತ್ಸಾಹ ನೀಡಿದನು?', options: ['ವಾಣಿಜ್ಯ', 'ಸಾಹಿತ್ಯ', 'ಸಂಗೀತ', 'ಶಿಲ್ಪ'], correctAnswer: 'ಸಾಹಿತ್ಯ' },
            { id: 32, text: 'ಪಂಪನ \'ಭಾರತ\' ಯಾವ ರಾಜನ ಆಶ್ರಯದಲ್ಲಿ ಬರೆಯಲ್ಪಟ್ಟಿತು?', options: ['ಅಮೋಘವರ್ಷ', 'ಇಂದ್ರ III', 'ಕೃಷ್ಣ III', 'ದಂತಿದುರ್ಗ'], correctAnswer: 'ಕೃಷ್ಣ III' },
            { id: 33, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಪ್ರಮುಖ ಶತ್ರು ರಾಜ್ಯ ಯಾವುದು?', options: ['ಚೋಳ', 'ಚಾಳುಕ್ಯ', 'ಪಲ್ಲವ', 'ಪಾಂಡ್ಯ'], correctAnswer: 'ಚೋಳ' },
            { id: 34, text: 'ಇಂದ್ರ III ಯಾವ ಶತ್ರುರಾಜನ ಮೇಲೆ ವಿಜಯ ಸಾಧಿಸಿದನು?', options: ['ಗಂಗ', 'ಪಲ್ಲವ', 'ಚೋಳ', 'ಪ್ರತಿಹಾರ'], correctAnswer: 'ಪ್ರತಿಹಾರ' },
            { id: 35, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದ ಪ್ರಸಿದ್ಧ ಜೈನ ಬಾಸದಿ?', options: ['ಮೆಗತಿ ಬಾಸದಿ', 'ಅಕ್ಕಮಹಾದೇವಿ ಬಾಸದಿ', 'ಚಂದ್ರಗುಪ್ತ ಬಾಸದಿ', 'ಬಸವಣ್ಣ ಬಾಸದಿ'], correctAnswer: 'ಚಂದ್ರಗುಪ್ತ ಬಾಸದಿ' },
            { id: 36, text: 'ಅಮೋಘವರ್ಷ I ಯಾವ ಕಲೆಗಳನ್ನು ಉತ್ತೇಜಿಸಿದನು?', options: ['ಚಿತ್ರ', 'ಸಂಗೀತ', 'ನೃತ್ಯ', 'ಮೂರೂ'], correctAnswer: 'ಮೂರೂ' },
            { id: 37, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದಲ್ಲಿ ಪ್ರಸಿದ್ಧ ಕವಿ?', options: ['ಪಂಪ', 'ರನ್ನ', 'ಪೊನ್ನ', 'ಮೂರೂ'], correctAnswer: 'ಮೂರೂ' },
            { id: 38, text: 'ಅಮೋಘವರ್ಷ I ಯಾವ ಬೌದ್ಧ ತತ್ತ್ವಜ್ಞನೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿದ್ದನು?', options: ['ದಿನನಾಗ', 'ನಾಗಾರ್ಜುನ', 'ಧರ್ಮಪಾಲ', 'ವಸುಬಂಧು'], correctAnswer: 'ಧರ್ಮಪಾಲ' },
            { id: 39, text: 'ರಾಷ್ಟ್ರಕೂಟರು ಯಾವ ಸಮುದ್ರದ ತೀರವನ್ನು ನಿಯಂತ್ರಿಸಿದರು?', options: ['ಅರಬ್ಬೀ ಸಮುದ್ರ', 'ಬಂಗಾಳ ಕೊಲ್ಲಿಯ', 'ಇಂಡಿಯನ್ ಓಷನ್', 'ಮೂರೂ'], correctAnswer: 'ಅರಬ್ಬೀ ಸಮುದ್ರ' },
            { id: 40, text: 'ಕೃಷ್ಣ III ಬರೆದ ಶಾಸನ ಪ್ರಸಿದ್ಧ?', options: ['ಕೊಳ್ಳಾಪುರ ಶಾಸನ', 'ಸಾಂಗಿ ಶಾಸನ', 'ಮಣ್ಯಖೇತ ಶಾಸನ', 'ಅಜಂತಾ ಶಾಸನ'], correctAnswer: 'ಸಾಂಗಿ ಶಾಸನ' },
            { id: 41, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದಲ್ಲಿ ಜೈನ ಧರ್ಮಪ್ರಚಾರಕ?', options: ['ಜಿನಸೇನ', 'ಪೂಜ್ಯಪಾದ', 'ಬಸವಣ್ಣ', 'ವಾಚನಕಾರರು'], correctAnswer: 'ಜಿನಸೇನ' },
            { id: 42, text: 'ಪಂಪನ ಕಾವ್ಯದ ವಿಷಯ?', options: ['ಭಾರತ', 'ರಾಮಾಯಣ', 'ಅದಿಪುರಾಣ', 'ಮಹಾಭಾರತ'], correctAnswer: 'ಮಹಾಭಾರತ' },
            { id: 43, text: 'ಅಮೋಘವರ್ಷನ ಆಡಳಿತ ಶೈಲಿ?', options: ['ಹಿಂಸಾತ್ಮಕ', 'ಧಾರ್ಮಿಕ', 'ಪ್ರಜಾಹಿತ', 'ಶೈವ'], correctAnswer: 'ಪ್ರಜಾಹಿತ' },
            { id: 44, text: 'ಇಂದ್ರ III ಯಾವ ನಗರವನ್ನು ಜಯಿಸಿದನು?', options: ['ಕಾನೌಜ್', 'ಹಂಪಿ', 'ಅಯೋಧ್ಯೆ', 'ತಲಕಾಡು'], correctAnswer: 'ಕಾನೌಜ್' },
            { id: 45, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಕಾಲದಲ್ಲಿ ತತ್ತ್ವಶಾಸ್ತ್ರ ಪ್ರಚಾರವಾದದ್ದು?', options: ['ಜೈನ', 'ಶೈವ', 'ಮಾಧ್ವ', 'ಬೌದ್ಧ'], correctAnswer: 'ಜೈನ' },
            { id: 46, text: 'ಅಮೋಘವರ್ಷನು ಎಷ್ಟು ವರ್ಷ ಆಳಿದನು?', options: ['10', '20', '30', '40'], correctAnswer: '40' },
            { id: 47, text: 'ರಾಷ್ಟ್ರಕೂಟ ವಂಶ ಪತನವಾದ ಶತಮಾನ?', options: ['9ನೇ', '10ನೇ', '11ನೇ', '12ನೇ'], correctAnswer: '11ನೇ' },
            { id: 48, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಅತ್ಯಂತ ದೀರ್ಘಾವಧಿ ಆಳಿದ ರಾಜ?', options: ['ಅಮೋಘವರ್ಷ I', 'ಕೃಷ್ಣ III', 'ಇಂದ್ರ III', 'ದಂತಿದುರ್ಗ'], correctAnswer: 'ಅಮೋಘವರ್ಷ I' },
            { id: 49, text: 'ರಾಷ್ಟ್ರಕೂಟರ ಸಾಂಸ್ಕೃತಿಕ ಕೊಡುಗೆ ಯಾವುದು?', options: ['ವೇಶರ ವಾಸ್ತುಶೈಲಿ', 'ಕವಿರಾಜಮಾರ್ಗ', 'ಗೋಮಟೇಶ್ವರ ಪ್ರತಿಮೆ', 'ಮೂರೂ'], correctAnswer: 'ಮೂರೂ' },
        ]
    },
];

const MockTest: React.FC = () => {
    const [selectedTest, setSelectedTest] = useState<Test | null>(null);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
    const [showResults, setShowResults] = useState(false);
    const [score, setScore] = useState(0);

    const handleSelectTest = (test: Test) => {
        setSelectedTest(test);
        setCurrentQuestionIndex(0);
        setUserAnswers({});
        setShowResults(false);
        setScore(0);
    };

    const handleAnswer = (questionId: number, answer: string) => {
        setUserAnswers(prev => ({ ...prev, [questionId]: answer }));
    };

    const handleNext = () => {
        if (selectedTest && currentQuestionIndex < selectedTest.questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        }
    };
    
    const handlePrev = () => {
        if (currentQuestionIndex > 0) {
            setCurrentQuestionIndex(prev => prev - 1);
        }
    };

    const handleSubmit = () => {
        if (!selectedTest) return;
        let correctAnswers = 0;
        selectedTest.questions.forEach(q => {
            if (userAnswers[q.id] === q.correctAnswer) {
                correctAnswers++;
            }
        });
        setScore((correctAnswers / selectedTest.questions.length) * 100);
        setShowResults(true);
    };

    const resetTest = () => {
        setSelectedTest(null);
    };

    if (!selectedTest) {
        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">Available Mock Tests</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {mockTests.map(test => (
                        <Card key={test.id} className="p-6 flex flex-col justify-between">
                            <div>
                                <h3 className="text-xl font-bold text-sky-600 dark:text-sky-400">{test.title}</h3>
                                <p className="text-slate-600 dark:text-slate-400 mt-2">{test.description}</p>
                            </div>
                            <button onClick={() => handleSelectTest(test)} className="mt-4 bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600 transition-colors">
                                Start Test
                            </button>
                        </Card>
                    ))}
                </div>
            </div>
        );
    }
    
    const currentQuestion = selectedTest.questions[currentQuestionIndex];

    return (
        <div className="max-w-4xl mx-auto">
            <button onClick={resetTest} className="mb-4 font-semibold text-sky-600 dark:text-sky-400 hover:underline">
                &larr; Back to Tests
            </button>
            <Card className="p-8">
                <h2 className="text-2xl font-bold mb-2">{selectedTest.title}</h2>
                <p className="text-slate-500 dark:text-slate-400 mb-6">Question {currentQuestionIndex + 1} of {selectedTest.questions.length}</p>

                <div className="mb-6">
                    <p className="text-lg font-semibold mb-4">{currentQuestion.text}</p>
                    <div className="space-y-3">
                        {currentQuestion.options.map(option => (
                            <label key={option} className={`block p-4 rounded-lg border-2 cursor-pointer transition-all ${userAnswers[currentQuestion.id] === option ? 'border-sky-500 bg-sky-50 dark:bg-sky-900/50' : 'border-slate-300 dark:border-slate-600 hover:border-sky-400'}`}>
                                <input
                                    type="radio"
                                    name={`question-${currentQuestion.id}`}
                                    value={option}
                                    checked={userAnswers[currentQuestion.id] === option}
                                    onChange={() => handleAnswer(currentQuestion.id, option)}
                                    className="hidden"
                                />
                                {option}
                            </label>
                        ))}
                    </div>
                </div>

                <div className="flex justify-between items-center">
                    <button onClick={handlePrev} disabled={currentQuestionIndex === 0} className="bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-200 font-bold py-2 px-4 rounded-lg hover:bg-slate-300 dark:hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed">
                        Previous
                    </button>
                    {currentQuestionIndex < selectedTest.questions.length - 1 ? (
                        <button onClick={handleNext} className="bg-sky-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-sky-600">
                            Next
                        </button>
                    ) : (
                        <button onClick={handleSubmit} className="bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600">
                            Submit
                        </button>
                    )}
                </div>
            </Card>

            <Modal isOpen={showResults} onClose={() => setShowResults(false)} title="Test Results">
                <div className="text-center">
                    <h3 className="text-2xl font-bold mb-4">Your Score: {score.toFixed(2)}%</h3>
                    <p className="text-slate-600 dark:text-slate-400 mb-6">You answered {Math.round(score/100 * selectedTest.questions.length)} out of {selectedTest.questions.length} questions correctly.</p>
                    <button onClick={() => {setShowResults(false); resetTest();}} className="bg-sky-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-sky-600">
                        Close
                    </button>
                </div>
            </Modal>
        </div>
    );
};

export default MockTest;

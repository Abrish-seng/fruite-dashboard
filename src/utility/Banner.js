import React from 'react'
import apple from '../assets/fruits/apple.png'
import orange from '../assets/fruits/orange.png' 
import avocado from '../assets/fruits/avocado.png'
import Cherry from '../assets/fruits/cherry.png'
import { a } from 'framer-motion/client'
const fruit = [
  {
    id: 1,
    image: apple,
    title: "Fresh Red Apple",
    price: "$32.00"
  },
  {
    id: 2,
    image: avocado,
    title: "Fresh Avocado",
    price: "$51.50"
  },
  {
    id: 3,
    image: orange,
    title: "Fresh Orange",
    price: "$29.00"
  },
  {
    id: 4,
    image: Cherry,
    title: "Fresh Cherry",
    price: "$91.50"
  },
  // Add more items as needed
];

export default fruit;


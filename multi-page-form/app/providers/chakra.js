"use client";
import { ChakraProvider, defaultSystem } from "@chakra-ui/react";

export function ChakraUIProvider({ children }) {
  return <ChakraProvider value={defaultSystem}>{children}</ChakraProvider>;
}

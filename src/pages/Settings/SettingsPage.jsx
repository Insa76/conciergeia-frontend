// src/pages/Settings.jsx
import React from "react";
import { TabGroup, TabList, Tab, TabPanels, TabPanel } from "@headlessui/react";
import UserManagement from "../Users/UsersPage";
import AppSettings from "../AppSettings";
import { motion } from "framer-motion";

const Settings = () => {
  return (
    <div className="relative z-10 flex flex-col items-center justify-center h-full px-4 text-center">
      {/* Fondo */}
      <div className="absolute inset-0 -z-10">
        <img
          src="/images/bar-settings.png"
          alt="Bar principal"
          className="w-full h-full object-cover object-center"
          onError={(e) => {
            e.target.style.opacity = 0;
          }}
        />
        <div className="absolute inset-0 bg-gray-900/50"></div>
      </div>

      {/* Contenido */}
      <div className="relative z-10 p-6 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-white"
          >
            Configuración
          </motion.h1>
          <p className="text-gray-300">
            Administra usuarios y ajustes del sistema.
          </p>
        </div>

        {/* Pestañas */}
        <TabGroup>
          <TabList className="flex space-x-1 rounded-lg bg-black/40 p-1 mb-6 border border-yellow-500/30">
            <Tab
              className={({ selected }) =>
                `w-full py-2 text-sm font-medium rounded-md transition-all ${
                  selected
                    ? "bg-yellow-600 text-black font-bold shadow-lg"
                    : "text-gray-300 hover:text-yellow-400"
                }`
              }
            >
              Gestión de Usuarios
            </Tab>
            <Tab
              className={({ selected }) =>
                `w-full py-2 text-sm font-medium rounded-md transition-all ${
                  selected
                    ? "bg-yellow-600 text-black font-bold shadow-lg"
                    : "text-gray-300 hover:text-yellow-400"
                }`
              }
            >
              Configuración de la App
            </Tab>
          </TabList>

          <TabPanels>
            <TabPanel>
              <UserManagement />
            </TabPanel>
            <TabPanel>
              <AppSettings />
            </TabPanel>
          </TabPanels>
        </TabGroup>
      </div>
    </div>
  );
};

export default Settings;

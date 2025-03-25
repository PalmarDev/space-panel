"use client";

import React, { useState, useEffect } from "react";
import { Image } from "@heroui/image";
import Link from "next/link";

import { Avatar } from "@heroui/avatar";

interface NavbarProps {
  userEmail: string | undefined;
  userName: string;
  role: string | undefined;
  geolocation: string | null;
}

const Navbar: React.FC<NavbarProps> = ({
  userEmail,
  userName,
  role,
  geolocation,
}) => {
  // useEffect(() => {
  //   console.log("NavBar userEmail: ", userEmail);
  //   console.log("NavBar userName: ", userName);
  //   console.log("NavBar role: ", role);
  //   console.log("NavBar geolocation: ", geolocation);
  // }, [userEmail, userName, role, geolocation]);

  const [userRole, setUserRole] = useState<string>("");

  useEffect(() => {
    switch (role) {
      case "ADMIN":
        setUserRole("Administrator");
        break;
      case "PM":
        setUserRole("Project Manager");
        break;
      case "DS":
        setUserRole("Designer");
        break;
      case "QA":
        setUserRole("Quality Assurance");
        break;
      default:
        setUserRole("No role found");
        break;
    }
  }, [role]);

  const [currentLocation, setCurrentLocation] = useState<string>("");

  const [latitude, setLatitude] = useState<number | null>(null);
  const [longitude, setLongitude] = useState<number | null>(null);

  useEffect(() => {
    if (geolocation) {
      const [lat, lon] = geolocation.split(",").map(Number);
      setLatitude(lat);
      setLongitude(lon);
    }
  }, [geolocation]);

  useEffect(() => {
    // Si no tenemos la latitud y longitud, no hacemos nada
    if (latitude === null || longitude === null) {
      return;
    }

    const fetchLocation = async () => {
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json&addressdetails=1`,
          {
            headers: {
              "User-Agent": "TuNombreDeAplicacion", // Reemplaza con el nombre de tu app
            },
          }
        );

        const data = await response.json();

        // Verificamos si la respuesta tiene la propiedad 'address'
        if (data?.address) {
          // console.log("data.address: ", data.address);
          const { country, state } = data.address;
          const formattedLocation = `${country}, ${state}`;
          setCurrentLocation(formattedLocation);
        } else {
          setCurrentLocation("No se pudo encontrar la ubicación");
        }
      } catch (error) {
        console.error("Error al obtener la ubicación:", error);
        setCurrentLocation("Error al obtener la ubicación");
      }
    };

    fetchLocation();
  }, [latitude, longitude]);

  return (
    <nav className=" flex h-[100px] z-[1000]  top-0 bg-black/50 w-full py-4 bgred-300 justify-between items-center  px-4 ">
      <Link id="logoNavbar" className="flex bgred-200" href="/panel-worker">
        <Image
          className="h-full place-self-center max-w-[150px]  drop-shadow-[0_1.8px_1.8px_rgba(0,0,0,0.8)]"
          src="https://github.com/BPM94/SCCTMD/raw/main/logos/logoSpaceCreations.png"
          alt=""
        />
      </Link>
      <div
        id="profileNavbar"
        className="flex justify-center items-center  gap-2 text[#6b776d] text-white h-full p-2 bgred-300"
      >
        <div className="flex flex-col max-[350px]:hidden justify-center items-end bggreen-300 ">
          <p className="textcenter text-xs min[500px]:text-base drop-shadow-[0_1.8px_1.8px_rgba(0,0,0,0.8)]">
            {userEmail}
          </p>
          <p className="textcenter text-sm min-[500px]:text-base drop-shadow-[0_1.8px_1.8px_rgba(0,0,0,0.8)]">
            {userName || "User Name"}
          </p>
          <p className="textcenter text-xs min[500px]:text-base drop-shadow-[0_1.8px_1.8px_rgba(0,0,0,0.8)]">
            {userRole}
          </p>
          <p className="textcenter text-xs min[500px]:text-base">
            Your current location is:
            <br className="sm:hidden" /> {currentLocation}
          </p>
        </div>
        <div className="flex justify-center items-center bggreen-300">
          <Avatar
            className="h-[60px] w-[60px] min-[350px]:w-[30px] min-[350px]:h-[30px] min-[400px]:w-[60px] min-[400px]:h-[60px]  text-large drop-shadow-[0_1.8px_1.8px_rgba(0,0,0,0.8)]"
            src="https://i.pravatar.cc/150?u=a04258114e29026708c"
          />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

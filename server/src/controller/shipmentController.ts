import { Request, Response } from "express";
import prisma from "../config/prisma";

export const getAllShipments = async (req: Request, res: Response) => {
  try {
    const allShipments = await prisma.shipment.findMany({
      where: {
        exist: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return res.status(200).json(allShipments);
  } catch (error) {
    return res.status(500).json({ error: "there no shipments" });
  }
};

export const getShipmentByPhone = async (req: Request, res: Response) => {
  const { phone } = req.params as { phone: string };
  if (!phone) {
    return res.status(400).json({ error: "Customer phone is required" });
  }
  try {
    const shipment = await prisma.shipment.findMany({
      where: {
        customerPhone: phone,
        exist: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    });
    return res.status(200).json(shipment);
  } catch (error) {
    return res.status(500).json({ error: "Failed to fetch shipment by phone" });
  }
};

export const CreateShipment = async (req: Request, res: Response) => {
  const {
    customerPhone,
    orderPrice,
    trackingCode,
    address,
    customerName,
    itemsCount,
  } = req.body;
  if (
    !customerPhone ||
    !orderPrice ||
    !trackingCode ||
    !address ||
    !customerName ||
    !itemsCount
  ) {
    return res.status(400).json({ error: "All fields are required" });
  }
  try {
    const newShipment = await prisma.shipment.create({
      data: {
        itemsCount,
        customerPhone,
        orderPrice,
        trackingCode,
        address,
        customerName,
        exist: true,
      },
    });
    return res
      .status(201)
      .json({ newShipment, message: "Shipment created successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to create shipment" });
  }
};

export const updateShipment = async (req: Request, res: Response) => {
  // 1. استخراج الآيدي كنص (كما فعلت أنت وهذا ممتاز)
  const { id } = req.params as { id: string };

  // 2. استخراج البيانات (أضفنا status لأنه مهم في التحديث)
  const {
    itemsCount,
    customerPhone,
    orderPrice,
    trackingCode,
    address,
    customerName,
    shippingCost,
    weight,
    status,
  } = req.body;

  try {
    const updatedShipment = await prisma.shipment.update({
      where: {
        id: parseInt(id), // ✅ طريقة البشمهندس (ممتازة)
      },
      data: {
        itemsCount,
        customerPhone,
        trackingCode,
        address,
        customerName,
        status,
        orderPrice: orderPrice ? Number(orderPrice) : undefined,
        shippingCost: shippingCost ? Number(shippingCost) : undefined,
        weight: weight ? Number(weight) : undefined,
      },
    });
    return res.status(200).json(updatedShipment);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Failed to update shipment" });
  }
};

export const deleteShipment = async (req: Request, res: Response) => {
  const { id } = req.params as { id: string };
  try {
    await prisma.shipment.update({
      where: {
        id: parseInt(id),
      },
      data: {
        exist: false,
      },
    });
    return res.status(200).json({ message: "Shipment deleted successfully" });
  } catch (error) {
    return res.status(500).json({ error: "Failed to delete shipment" });
  }
};

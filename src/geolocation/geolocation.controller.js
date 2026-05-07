import { Router } from "express";
import { GeolocationService } from "./geolocation.service.js";

// É PROIBIDO IMPORTAR QUALQUER COISA ADICIONAL AQUI!

export class GeolocationController {
  constructor() {
    this.geolocationService = new GeolocationService();
    this.router = Router();
  }

  setupRoutes() {
    this.router.get("/inverted", this.getInvertedCoords.bind(this));
    this.router.get("/nearest", this.getNearestCoord.bind(this));

    this.router.get("/", this.getAllCoords.bind(this));
    this.router.get("/:index", this.getCoordsByIndex.bind(this));
    this.router.delete("/:index", this.deleteCoordsByIndex.bind(this));
    this.router.put("/:index", this.updateCoordsByIndex.bind(this));
    this.router.patch("/:index", this.patchCoordsByIndex.bind(this));
    this.router.post("/", this.createCoords.bind(this));
  }

  async getAllCoords(req, res) {
    const coords = this.geolocationService.getAll();
    res.status(200).json(coords);
  }

  async getCoordsByIndex(req, res) {
    const index = Number(req.params.index);
    const coord = this.geolocationService.getByIndex(index);
    if (!coord) {
      return res.status(404).json({ message: "Coordenada não encontrada." });
    }
    res.status(200).json(coord);
  }

  async createCoords(req, res) {
    const coords = req.body;
    const created = this.geolocationService.create(coords);
    res.status(201).json(created);
  }

  async updateCoordsByIndex(req, res) {
    const index = Number(req.params.index);
    const coords = req.body;
    const updated = this.geolocationService.updateByIndex(index, coords);
    if (!updated) {
      return res.status(404).json({ message: "Coordenada não encontrada." });
    }
    res.status(200).json(updated);
  }

  async patchCoordsByIndex(req, res) {
    const index = Number(req.params.index);
    const partialCoords = req.body;
    const updated = this.geolocationService.patchByIndex(index, partialCoords);
    if (!updated) {
      return res.status(404).json({ message: "Coordenada não encontrada." });
    }
    res.status(200).json(updated);
  }

  async deleteCoordsByIndex(req, res) {
    const index = Number(req.params.index);
    const deleted = this.geolocationService.deleteByIndex(index);
    if (!deleted) {
      return res.status(404).json({ message: "Coordenada não encontrada." });
    }
    res.status(200).json(deleted);
  }

  async getInvertedCoords(req, res) {
    const coords = this.geolocationService.getInverted();
    res.status(200).json(coords);
  }

  async getNearestCoord(req, res) {
    const lat = Number(req.query.latitude);
    const lon = Number(req.query.longitude);
    const nearest = this.geolocationService.getNearest(lat, lon);
    if (!nearest) {
      return res.status(404).json({ message: "Nenhuma coordenada cadastrada." });
    }
    res.status(200).json(nearest);
  }
}

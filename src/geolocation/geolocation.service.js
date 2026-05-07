import { GeolocationModel } from "./geolocation.model.js";

// É PROIBIDO IMPORTAR QUALQUER COISA ADICIONAL AQUI!

export class GeolocationService {
  constructor() {
    this.geolocationModel = new GeolocationModel();
  }

  getAll() {
    return this.geolocationModel.getAll();
  }

  getByIndex(index) {
    return this.geolocationModel.getByIndex(index);
  }

  create(coords) {
    return this.geolocationModel.create(coords);
  }

  updateByIndex(index, coords) {
    return this.geolocationModel.updateByIndex(index, coords);
  }

  patchByIndex(index, partialCoords) {
    return this.geolocationModel.patchByIndex(index, partialCoords);
  }

  deleteByIndex(index) {
    return this.geolocationModel.deleteByIndex(index);
  }

  getInverted() {
    return this.geolocationModel.getInverted();
  }

  getNearest(lat, lon) {
    return this.geolocationModel.getNearest(lat, lon);
  }
}

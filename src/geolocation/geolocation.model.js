class Node {
  constructor(data) {
    this.data = data;
    this.next = null;
  }
}

class LinkedList {
  constructor() {
    this.head = null;
    this.size = 0;
  }

  append(data) {
    const node = new Node(data);
    if (!this.head) {
      this.head = node;
    } else {
      let current = this.head;
      while (current.next) {
        current = current.next;
      }
      current.next = node;
    }
    this.size++;
  }

  getAt(index) {
    if (index < 0 || index >= this.size) return null;
    let current = this.head;
    for (let i = 0; i < index; i++) {
      current = current.next;
    }
    return current;
  }

  updateAt(index, data) {
    const node = this.getAt(index);
    if (!node) return null;
    node.data = data;
    return node.data;
  }

  patchAt(index, partialData) {
    const node = this.getAt(index);
    if (!node) return null;
    node.data = { ...node.data, ...partialData };
    return node.data;
  }

  deleteAt(index) {
    if (index < 0 || index >= this.size) return null;
    let removed;
    if (index === 0) {
      removed = this.head;
      this.head = this.head.next;
    } else {
      const prev = this.getAt(index - 1);
      removed = prev.next;
      prev.next = removed.next;
    }
    this.size--;
    return removed.data;
  }

  toArray() {
    const result = [];
    let current = this.head;
    while (current) {
      result.push(current.data);
      current = current.next;
    }
    return result;
  }

  toArrayReversed() {
    return this.toArray().reverse();
  }

  findNearest(lat, lon) {
    if (!this.head) return null;
    let nearest = null;
    let minDistance = Infinity;
    let current = this.head;
    while (current) {
      const distance = Math.abs(current.data.latitude - lat) + Math.abs(current.data.longitude - lon);
      if (distance < minDistance) {
        minDistance = distance;
        nearest = current.data;
      }
      current = current.next;
    }
    return nearest;
  }
}

export class GeolocationModel {
  constructor() {
    this.linkedList = new LinkedList();
  }

  getAll() {
    return this.linkedList.toArray();
  }

  getByIndex(index) {
    const node = this.linkedList.getAt(index);
    return node ? node.data : null;
  }

  create(coords) {
    this.linkedList.append(coords);
    return coords;
  }

  updateByIndex(index, coords) {
    return this.linkedList.updateAt(index, coords);
  }

  patchByIndex(index, partialCoords) {
    return this.linkedList.patchAt(index, partialCoords);
  }

  deleteByIndex(index) {
    return this.linkedList.deleteAt(index);
  }

  getInverted() {
    return this.linkedList.toArrayReversed();
  }

  getNearest(lat, lon) {
    return this.linkedList.findNearest(lat, lon);
  }
}

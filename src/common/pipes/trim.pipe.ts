import { PipeTransform, Injectable } from '@nestjs/common';

@Injectable()
export class TrimPipe implements PipeTransform {
  transform(value: any) {
    return this.trimValue(value, new WeakSet());
  }

  private trimValue(value: any, visited: WeakSet<object>): any {
    if (typeof value === 'string') {
      return value.trim();
    }

    if (value === null || typeof value !== 'object') {
      return value;
    }

    if (visited.has(value)) {
      return value;
    }

    const prototype = Object.getPrototypeOf(value);

    if (
      !Array.isArray(value) &&
      prototype !== Object.prototype &&
      prototype !== null
    ) {
      return value;
    }

    visited.add(value);

    if (Array.isArray(value)) {
      return value.map((item) => this.trimValue(item, visited));
    }

    for (const key of Object.keys(value)) {
      value[key] = this.trimValue(value[key], visited);
    }

    return value;
  }
}
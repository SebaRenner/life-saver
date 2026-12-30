import { Injectable } from '@angular/core';
import {
  addQuietZone,
  construct3DMatrix,
  createBaseLayer,
  stlToBlob,
  trianglesToStl,
} from '../utils/stl.utils';
import { invertMatrix, matrixToTriangles } from '../utils/geometry.utils';

@Injectable({
  providedIn: 'root',
})
export class StlService {
  generateStlFile(matrix: boolean[][]): { black: Blob; white: Blob } {
    const quietZoneSize = 4;

    const paddedMatrix = addQuietZone(matrix, quietZoneSize);

    const baseLayer = createBaseLayer(paddedMatrix);

    const whiteMatrix3D = construct3DMatrix(invertMatrix(paddedMatrix), baseLayer);
    const blackMatrix3D = construct3DMatrix(paddedMatrix, invertMatrix(baseLayer));
    
    const whiteTriangles = matrixToTriangles(whiteMatrix3D);
    const blackTriangles = matrixToTriangles(blackMatrix3D);

    const blackStl = trianglesToStl(blackTriangles);
    const whiteStl = trianglesToStl(whiteTriangles);

    return {
      black: stlToBlob(blackStl),
      white: stlToBlob(whiteStl),
    };
  }
}

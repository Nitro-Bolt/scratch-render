/**
 * Multiply one component of a camera transform without allowing Infinity * 0 to become NaN.
 * @param {number} value coordinate to transform
 * @param {number} coefficient matrix coefficient
 * @returns {number} transformed component
 */
const multiplyTransformComponent = (value, coefficient) => (coefficient === 0 ? 0 : value * coefficient);

const hasCameraTransform = camera => Boolean(camera &&
    (camera.x !== 0 || camera.y !== 0 || camera.direction !== 90 || camera.zoom !== 100));

module.exports = {multiplyTransformComponent, hasCameraTransform};

import { TemperatureVO } from '../../valueobjects/TemperatureVO';
import TemperatureUtil from '../../utils/TemperatureUtil';
 
describe("TemperatureUtil unit tests", () => {
    const { convert } = TemperatureUtil();
 
    test('Given Temperature 20C When convert Then 68F', () => {
      // GIVEN
      let input = new TemperatureVO(20, "CELSIUS");
      let expectedOutput = new TemperatureVO(68, "FAHRENHEIT");
 
      // WHEN
      let actualOutput = convert(input, "FAHRENHEIT");
 
      // THEN
      expect(actualOutput.value).toBe(expectedOutput.value);
      expect(actualOutput.unit).toBe(expectedOutput.unit);
    })
});
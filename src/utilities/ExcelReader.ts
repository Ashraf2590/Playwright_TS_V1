import * as XLSX from "xlsx";

export class ExcelReader {

  static getLoginData(testCase: string) {

    const workbook = XLSX.readFile(
      "test-data/TestData.xlsx"
    );

    const sheet = workbook.Sheets["LoginData"];

    const data: any[] =
      XLSX.utils.sheet_to_json(sheet);

    const record = data.find(
      row => row.TestCase === testCase
    );

    if (!record) {
      throw new Error(
        `Test data not found: ${testCase}`
      );
    }

    return record;
  }
}
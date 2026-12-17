import { ChangeDetectionStrategy, Component } from '@angular/core';
import { IgxExcelModule } from 'igniteui-angular-excel';
import { ExcelUtility } from '../ExcelUtility';

@Component({
  selector: 'app-home',
  templateUrl: './home.html',
  styleUrl: './home.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [IgxExcelModule],
})
export class Home {
  protected readonly gridData = Array.from({ length: 5 }, (_, i) => ({
    ID: i,
    TaskName: 'Task ' + i,
    Assignee: '担当者' + i,
    Progress: Math.floor(Math.random() * 11) * 10,
  }));

  protected async changeFile(files: FileList | null): Promise<void> {
    if (files === null || files.length === 0) {
      return;
    }

    // Workbook の読み込み
    const workbook = await ExcelUtility.load(files[0]);

    // gridData の書き込み
    const rowOffset = 5;
    const cellOffset = 1;
    const keys = Object.keys(this.gridData[0]);
    for (let i = 0; i < this.gridData.length; i++) {
      for (let j = 0; j < keys.length; j++) {
        workbook.worksheets(0).rows(i + rowOffset).cells(j + cellOffset).value = (this.gridData[i] as Record<string, unknown>)[keys[j]];
      }
    }

    // Workbook の保存
    await ExcelUtility.save(workbook, 'TaskProgress');
  }
}

import React from 'react';
import Icon from '../../../components/AppIcon';

const SubjectInfoPanel = ({ subjects }) => {
  return (
    <div className="bg-card rounded-lg border border-border shadow-soft">
      <div className="p-6 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
            <Icon name="BookOpen" size={20} color="var(--color-primary)" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-foreground">Subject Information</h2>
            <p className="text-sm text-muted-foreground">Complete details of your enrolled subjects</p>
          </div>
        </div>
      </div>
      <div className="p-6">
        <div className="space-y-4 max-h-[600px] overflow-y-auto">
          {subjects?.map((subject) => (
            <div
              key={subject?.id}
              className="p-4 rounded-lg border border-border hover:border-primary/50 transition-colors duration-200"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-foreground">{subject?.name}</h3>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${
                      subject?.type === 'Theory' ?'bg-primary/10 text-primary' 
                        : subject?.type === 'Lab' ?'bg-accent/10 text-accent' :'bg-secondary/10 text-secondary'
                    }`}>
                      {subject?.type}
                    </span>
                  </div>
                  <p className="text-sm text-muted-foreground">Code: {subject?.code}</p>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-foreground">{subject?.credits} Credits</div>
                  <div className="text-xs text-muted-foreground">{subject?.frequency}x per week</div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="User" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-muted-foreground">Faculty:</span>
                  <span className="font-medium text-foreground">{subject?.faculty}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="Mail" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-muted-foreground">Contact:</span>
                  <span className="text-foreground">{subject?.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Icon name="MapPin" size={14} color="var(--color-muted-foreground)" />
                  <span className="text-muted-foreground">Room:</span>
                  <span className="text-foreground">{subject?.room}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SubjectInfoPanel;